const TIMEOUT_MS = 9_000
const MAX_TOKENS = 400

// Called over REST rather than through the SDK: the SDK resolved to API
// version v1 in production, which rejects system instructions, so every
// request failed. Pinning v1beta in the URL keeps that from coming back.
// Free-tier quota is counted per model, so the second one is a real backup.
const GEMINI_MODELS = ["gemini-3.5-flash-lite", "gemini-2.5-flash-lite"]

async function postJson(url: string, headers: Record<string, string>, body: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`)
  return res.json()
}

async function askGemini(model: string, system: string, questions: string[]): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY
  if (!apiKey) throw new Error("GEMINI_API_KEY not set")
  const data = await postJson(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    { "x-goog-api-key": apiKey },
    {
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: formatQuestions(questions) }] }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: MAX_TOKENS,
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: { onTopic: { type: "BOOLEAN" }, answer: { type: "STRING" } },
          required: ["onTopic", "answer"],
        },
      },
    },
  )
  const parts: { text?: string }[] = data?.candidates?.[0]?.content?.parts ?? []
  return parts.map((p) => p.text ?? "").join("")
}

async function askOpenRouter(system: string, questions: string[]): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) throw new Error("OPENROUTER_API_KEY not set")
  const data = await postJson(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      Authorization: `Bearer ${apiKey}`,
      // Header values must be ASCII: an em dash here made fetch throw on every call.
      "X-Title": "Salah Uddin Selim Portfolio",
    },
    {
      model: "google/gemma-4-31b-it:free",
      messages: [
        { role: "system", content: system },
        { role: "user", content: formatQuestions(questions) },
      ],
      max_tokens: MAX_TOKENS,
      temperature: 0.3,
    },
  )
  return data?.choices?.[0]?.message?.content ?? ""
}

export function formatQuestions(questions: string[]): string {
  const earlier = questions.slice(0, -1)
  const current = questions[questions.length - 1]
  return earlier.length
    ? `Earlier questions, for context only:\n${earlier.map((q) => `- ${q}`).join("\n")}\n\nAnswer this question:\n${current}`
    : current
}

/** Tried in order until one returns a usable reply. */
export const providers: { name: string; ask: (s: string, q: string[]) => Promise<string> }[] = [
  ...GEMINI_MODELS.map((m) => ({
    name: m,
    ask: (s: string, q: string[]) => askGemini(m, s, q),
  })),
  { name: "openrouter", ask: askOpenRouter },
]
