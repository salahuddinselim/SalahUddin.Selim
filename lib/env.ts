import { z } from "zod"
import { getRedisCredentials } from "./rate-limit"

const envSchema = z.object({
  NEXT_PUBLIC_SANITY_PROJECT_ID: z.string().min(1, "NEXT_PUBLIC_SANITY_PROJECT_ID is required"),
  NEXT_PUBLIC_SANITY_DATASET: z.string().min(1, "NEXT_PUBLIC_SANITY_DATASET is required"),
  NEXT_PUBLIC_SANITY_API_VERSION: z.string().default("2025-01-01"),
  NEXT_PUBLIC_TURNSTILE_SITEKEY: z.string().min(1, "NEXT_PUBLIC_TURNSTILE_SITEKEY is required"),
  NEXT_PUBLIC_SITE_URL: z.string().url("NEXT_PUBLIC_SITE_URL must be a valid URL").optional(),

  SANITY_API_TOKEN: z.string().optional(),
  SANITY_REVALIDATE_SECRET: z.string().optional(),
  TURNSTILE_SECRET_KEY: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  CONTACT_EMAIL: z.string().email("CONTACT_EMAIL must be a valid email").optional(),
  GEMINI_API_KEY: z.string().optional(),
  GOOGLE_API_KEY: z.string().optional(),
  GITHUB_TOKEN: z.string().optional(),

  UPSTASH_REDIS_REST_URL: z.string().url("UPSTASH_REDIS_REST_URL must be a valid URL").optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().optional(),
  // Same database, as named by Vercel's Marketplace integration.
  KV_REST_API_URL: z.string().url("KV_REST_API_URL must be a valid URL").optional(),
  KV_REST_API_TOKEN: z.string().optional(),

  VERCEL_ENV: z.string().optional(),
  VERCEL_URL: z.string().optional(),
})

export type Env = z.infer<typeof envSchema>

const PRODUCTION_RECOMMENDED_KEYS = [
  "SANITY_API_TOKEN",
  "TURNSTILE_SECRET_KEY",
  "RESEND_API_KEY",
  "CONTACT_EMAIL",
] as const

export function validateEnv(): Env {
  const parsed = envSchema.safeParse(process.env)
  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors
    console.error("\n❌ Environment variable validation failed:\n")
    for (const [key, messages] of Object.entries(errors)) {
      for (const msg of messages!) {
        console.error(`   ${key}: ${msg}`)
      }
    }
    if (process.env.NODE_ENV === "production") {
      process.exit(1)
    }
    console.error("\n⚠️  Build continuing in development mode — some features may not work.\n")
  }

  if (process.env.NODE_ENV === "production") {
    const missing: string[] = PRODUCTION_RECOMMENDED_KEYS.filter((key) => !process.env[key])
    if (!getRedisCredentials()) missing.push("UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN")
    if (missing.length > 0) {
      console.warn(
        `\n⚠️  Production build is missing recommended env vars: ${missing.join(", ")}\n` +
          `   Affected features will silently degrade (e.g. contact emails only logged, ` +
          `visit stats not persisted, rate limiting falls back to in-memory).\n`,
      )
    }
  }

  return parsed.data ?? ({} as Env)
}
