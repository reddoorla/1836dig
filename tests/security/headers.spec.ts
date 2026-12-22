import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Holds src/hooks.server.ts (which says why it exists) to netlify.toml's `/*`
// [[headers]] block: the names and values are read out of the file, so the two
// lists cannot drift apart. It needs no browser.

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

const routes: [path: string, status: number][] = [
  ["/", 200],
  ["/privacy", 200],
  ["/health", 200],
  ["/no-such-page", 404],
];

for (const [path, status] of routes) {
  test(`${path} is served with every baseline security header`, async ({
    request,
  }) => {
    const response = await request.get(path);
    // A 500 that happened to carry the headers must not pass.
    expect(response.status(), path).toBe(status);
    const sent = response.headers();
    for (const [name, value] of Object.entries(expected)) {
      expect(sent[name.toLowerCase()], `${path}: ${name}`).toBe(value);
    }
  });
}
