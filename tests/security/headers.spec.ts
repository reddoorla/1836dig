import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// netlify.toml's `/*` [[headers]] block reaches only the files Netlify's CDN
// serves. Every page of this site is rendered by a function
// (`prerender = false`), and before src/hooks.server.ts existed production
// sent `/` and `/privacy` with none of these headers but Netlify's own default
// HSTS and nosniff (measured 2026-12-22). The hook now sets them on rendered
// responses, and this spec reads the names and values out of netlify.toml so
// the two lists cannot drift apart. It needs no browser.

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

/** The header names and values of netlify.toml's `for = "/*"` block. */
function netlifyBaselineHeaders(): Record<string, string> {
  const toml = readFileSync(resolve(repoRoot, "netlify.toml"), "utf8");
  const block = toml
    .split("[[headers]]")
    .find((part) => /^\s*for\s*=\s*"\/\*"/m.test(part));
  if (!block) throw new Error('netlify.toml has no [[headers]] for "/*"');
  const headers: Record<string, string> = {};
  for (const match of block.matchAll(
    /^\s*([A-Za-z-]+)\s*=\s*"([^"]*)"\s*$/gm,
  )) {
    const [, name, value] = match;
    if (name !== "for") headers[name] = value;
  }
  return headers;
}

const expected = netlifyBaselineHeaders();

test("netlify.toml's baseline block is the six headers this spec expects to find", () => {
  // Guards the parser: an empty or partial read would make the tests below
  // pass on nothing.
  expect(Object.keys(expected).sort()).toEqual([
    "Cross-Origin-Opener-Policy",
    "Permissions-Policy",
    "Referrer-Policy",
    "Strict-Transport-Security",
    "X-Content-Type-Options",
    "X-Frame-Options",
  ]);
});

for (const path of ["/", "/privacy", "/health", "/no-such-page"]) {
  test(`${path} is served with every baseline security header`, async ({
    request,
  }) => {
    const response = await request.get(path);
    const sent = response.headers();
    for (const [name, value] of Object.entries(expected)) {
      expect(sent[name.toLowerCase()], `${path}: ${name}`).toBe(value);
    }
  });
}
