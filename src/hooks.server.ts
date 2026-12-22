import type { Handle } from "@sveltejs/kit/hooks";

// netlify.toml's `/*` [[headers]] block reaches only the files Netlify's CDN
// serves. Every page here is rendered by a function (`prerender = false`), so
// without this hook `/` and `/privacy` went out with none of them but
// Netlify's own default HSTS and nosniff. Keep the two lists the same:
// tests/security/headers.spec.ts reads netlify.toml and fails when they differ.
// The CSP is not here: SvelteKit sends it per response (sveltekit.config.js).
// This covers every response that reaches `handle`. Kit's own CSRF refusal (a
// cross-site form POST, 403, plain text) returns before it and gets none.
const BASELINE_SECURITY_HEADERS: Record<string, string> = {
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  "Cross-Origin-Opener-Policy": "same-origin",
};

export const handle: Handle = async ({ event, resolve }) => {
  const response = await resolve(event);
  for (const [name, value] of Object.entries(BASELINE_SECURITY_HEADERS)) {
    response.headers.set(name, value);
  }
  return response;
};
