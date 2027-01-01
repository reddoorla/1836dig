import { test, expect } from "@playwright/test";

// Kit turns a dropped connection into an `error` result, and applying one
// replaces the page, and the typed address, with the site's error page.
// Every POST is aborted, so nothing is sent.
test("a send that gets no answer keeps the address and moves to the reason", async ({
  page,
}) => {
  // A cold dev server can take 30s to hydrate the page.
  test.setTimeout(60_000);
  await page.route("**/*", (route) =>
    route.request().method() === "POST"
      ? route.abort("internetdisconnected")
      : route.fallback(),
  );
  await page.goto("/");
  await page.locator("html[data-hydrated]").waitFor({ state: "attached" });
  await page.getByLabel("Email").fill("buyer@example.com");
  for (let i = 0; i < 2; i++) {
    await page.getByRole("button", { name: "CONTACT US" }).click();
    const alert = page.getByRole("alert");
    await expect(alert).toContainText("couldn't send");
    await expect(alert).toBeFocused();
    await expect(page.getByLabel("Email")).toHaveValue("buyer@example.com");
  }
});

// The box had `outline-none`, so only the text cursor showed where the
// keyboard was.
test("the address box shows a focus ring to the keyboard and not to a pointer", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.goto("/");
  await page.locator("html[data-hydrated]").waitFor({ state: "attached" });
  const email = page.getByLabel("Email");
  await page.keyboard.press("Tab");
  await expect(email).toBeFocused();
  await expect(email).not.toHaveCSS("outline-style", "none");

  await page.keyboard.press("Tab");
  await page.getByText("Email", { exact: true }).click();
  await expect(email).toBeFocused();
  await expect(email).toHaveCSS("outline-style", "none");

  // A Tab pressed outside the page arrives as a keyup alone.
  await page.keyboard.up("Tab");
  await expect(email).not.toHaveCSS("outline-style", "none");

  await email.click();
  await expect(email).toHaveCSS("outline-style", "none");
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(email).toBeFocused();
  await expect(email).not.toHaveCSS("outline-style", "none");
});
