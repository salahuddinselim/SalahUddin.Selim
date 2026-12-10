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
