import { test, expect } from "@playwright/test"

test.describe("Homepage", () => {
  test("loads and displays key sections", async ({ page }) => {
    await page.goto("/")

    await expect(page).toHaveTitle(/Salah Uddin Selim/)
    await expect(page.locator("h1")).toBeVisible()
  })

  test("contact form renders and accepts input", async ({ page }) => {
    await page.goto("/")

    const form = page.locator("#contact form")
    await form.getByLabel("Name").fill("Test User")
    await form.getByLabel("Email").fill("test@example.com")
    await form.getByLabel("Subject").fill("Hello")
    await form.getByLabel("Message").fill("This is a test message from Playwright e2e.")
    await expect(form.getByLabel("Name")).toHaveValue("Test User")
    await expect(form.getByRole("button", { name: "Send Message" })).toBeEnabled()
  })

  test("social links open on scroll and the button folds them", async ({ page }) => {
    await page.goto("/")
    const contact = page.locator("#contact")
    await expect(contact.getByRole("link", { name: "GitHub" })).toHaveCount(0)
    await contact.getByRole("heading", { name: "How I Work" }).scrollIntoViewIfNeeded()
    // They open on their own when scrolled to, and the button folds them again.
    await expect(contact.getByRole("link", { name: "GitHub" })).toBeVisible()
    await expect(contact.getByRole("link", { name: "Email" })).toBeVisible()
    await contact.getByRole("button", { name: "Close social links" }).click()
    await expect(contact.getByRole("link", { name: "GitHub" })).toHaveCount(0)
  })

  test("social dock grows on hover without moving the headline", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/")
    const icon = page.getByRole("list", { name: "Social links" }).getByRole("listitem").nth(2)
    const heading = page.locator("h1")
    const widthBefore = (await icon.boundingBox())!.width
    const headingBefore = (await heading.boundingBox())!.height
    await icon.hover()
    await expect
      .poll(async () => (await icon.boundingBox())!.width)
      .toBeGreaterThan(widthBefore + 10)
    expect((await heading.boundingBox())!.height).toBe(headingBefore)
  })

  test("shows Why Hire Me directly after the hero", async ({ page }) => {
    await page.goto("/")

    const section = page.locator("#why-hire-me")
    await expect(section.getByRole("heading", { name: "Why Hire Me" })).toBeAttached()
    await expect(section.locator("li")).toHaveCount(3)

    const order = await page.$$eval("main > *", (els) => els.map((el) => el.id || el.tagName))
    expect(order).toEqual([
      "SECTION",
      "why-hire-me",
      "projects-preview",
      "about-preview",
      "experience",
      "contact",
    ])
  })
})

test.describe("Projects page", () => {
  test("shows short cards and opens the full write-up in a pop-up", async ({ page }) => {
    await page.goto("/projects")
    const cards = page.locator("#projects article")
    await expect(cards.filter({ visible: true })).toHaveCount(6)

    const seeMore = page.getByRole("link", { name: /See more about/ }).first()
    await seeMore.click()
    const dialog = page.getByRole("dialog")
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole("link", { name: "Full page" })).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(dialog).toHaveCount(0)
    await expect(seeMore).toBeFocused()

    await page.getByRole("button", { name: "Show more projects" }).click()
    await expect(cards.filter({ visible: true })).toHaveCount(12)

    const tech = cards.first().getByRole("list", { name: "Technologies" })
    await expect(tech).toBeHidden()
    await cards.first().getByRole("button", { name: "Tech" }).click()
    await expect(tech).toBeVisible()
    await cards.first().getByRole("button", { name: "Tech" }).click()
    await expect(tech).toBeHidden()
  })
})

test.describe("Skills page", () => {
  test("switches the panel with the category tabs", async ({ page }) => {
    await page.goto("/forge")
    await page.getByRole("button", { name: "Data & ML" }).click()
    await expect(page.getByRole("heading", { level: 2, name: "Data & ML" })).toBeVisible()
    await expect(page.getByRole("heading", { level: 2, name: "Languages" })).toBeHidden()
    await page.getByRole("button", { name: "Data & ML" }).click()
    await expect(page.getByRole("heading", { level: 2, name: "Data & ML" })).toBeHidden()
  })
})

test.describe("Grade chart", () => {
  test("draws itself once when scrolled into view", async ({ page }) => {
    await page.goto("/")
    const plot = page.locator(".grade-plot")
    await expect(plot).toHaveAttribute("data-inview", "wait")
    await plot.scrollIntoViewIfNeeded()
    await expect(plot).toHaveAttribute("data-inview", "play")
  })

  test("offers every term as a table", async ({ page }) => {
    await page.goto("/")
    const about = page.locator("#about-preview")
    await about.getByText("View as table").click()
    await expect(about.locator("tbody tr")).toHaveCount(12)
    await expect(about.locator("tbody tr").last()).toContainText("3.79")
  })
})

test.describe("Research page", () => {
  test("lists all papers", async ({ page }) => {
    await page.goto("/research")
    await expect(page.getByRole("heading", { level: 1, name: "Research Work" })).toBeVisible()
    await expect(page.getByText("Blood Cell Leukemia Classification")).toBeAttached()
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
