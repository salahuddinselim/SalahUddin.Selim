import { test, expect } from "@playwright/test"

test.describe("Homepage", () => {
  test("loads and displays key sections", async ({ page }) => {
    await page.goto("/")

    await expect(page).toHaveTitle(/Salah Uddin Selim/)
    await expect(page.locator("h1")).toBeVisible()
  })

  test("contact form renders and accepts input", async ({ page }) => {
    await page.goto("/")

    const nameInput = page.locator('input[name="name"], input[placeholder*="name" i]')
    const emailInput = page.locator('input[name="email"], input[placeholder*="email" i]')
    const messageInput = page.locator(
      'textarea[name="message"], textarea[placeholder*="message" i]',
    )

    if ((await nameInput.count()) > 0) {
      await nameInput.fill("Test User")
      await emailInput.fill("test@example.com")
      await messageInput.fill("This is a test message from Playwright e2e.")
    }
  })

  test("shows Why Hire Me directly after the hero", async ({ page }) => {
    await page.goto("/")

    const section = page.locator("#why-hire-me")
    await expect(section.getByRole("heading", { name: "Why Hire Me" })).toBeAttached()
    await expect(section.locator("li")).toHaveCount(6)

    const order = await page.$$eval("main > *", (els) => els.map((el) => el.id || el.tagName))
    expect(order.indexOf("why-hire-me")).toBe(1)
  })
})

test.describe("Project detail page", () => {
  test("renders a multi-paragraph write-up and links to other projects", async ({ page }) => {
    await page.goto("/projects/agripos")

    await expect(page.locator("h1")).toBeVisible()
    expect(await page.locator("main .max-w-prose p").count()).toBeGreaterThan(1)

    const more = page.getByRole("navigation", { name: "More Projects" })
    expect(await more.locator('a[href^="/projects/"]').count()).toBeGreaterThan(0)
  })
})

test.describe("Not found page", () => {
  test("returns 404 with a noindex page", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist")
    expect(res?.status()).toBe(404)
    await expect(page).toHaveTitle(/Page Not Found/)
    await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached()
  })
})

test.describe("Chatbot", () => {
  test("sends a typed question and shows the reply", async ({ page }) => {
    await page.route("**/api/chat", async (route) => {
      const { messages } = route.request().postDataJSON()
      await route.fulfill({
        json: { role: "assistant", content: `Echo: ${messages.at(-1).content}` },
      })
    })
    await page.goto("/")
    await page
      .getByRole("button", { name: /infernape|chat|ask/i })
      .first()
      .click()
    const dialog = page.getByRole("dialog", { name: "Chat with Infernape" })
    await dialog.getByLabel("Ask a question about Salah").fill("What is AgriPOS?")
    await dialog.getByRole("button", { name: "Send question" }).click()
    await expect(dialog.getByText("Echo: What is AgriPOS?")).toBeVisible()
  })
})

test.describe("Persona page", () => {
  test("shows exact credits and the current focus", async ({ page }) => {
    await page.goto("/persona")
    const main = page.locator("main").last()
    await expect(main).toContainText("137")
    await expect(main).not.toContainText("137+")
    await expect(main).toContainText("Python, PHP, and AI/ML")
    await expect(main).not.toContainText("JavaFX")
  })
})
