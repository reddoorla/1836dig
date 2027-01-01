# 1836dig — Work Journal

Running log of build work: what was done, why, and where it landed.
Chronological — newest entry at the bottom.

The convention is in [CLAUDE.md](../CLAUDE.md) under "The work journal". In
short: every working session appends a dated entry, prose over bullets, why
over what, and history is never edited to be right — a later entry corrects an
earlier one and says so.

---

## 2026-09-05 — Journal opened, 11 commits of history summarised rather than reconstructed (`chore/work-journal`)

The journal starts today, so this first entry is a **backfill**: a coarse
summary written from the commit log, not from memory. Detail below this line is
trustworthy; detail above it is not, and nothing here should be cited as though
someone wrote it down at the time. For anything before 2026-09-05 the commit
log is the record.

**What this repo is.** The one-page site for
[1836dig.com](https://www.1836dig.com/) — 1836 Digital Investment Group —
converted off Webflow onto the Reddoor stack: SvelteKit 2 / Svelte 5 /
Tailwind 4 on adapter-netlify, **no CMS**. There is one page and its content is
hardcoded in `src/routes/+page.svelte`. The point of the conversion was to stop
paying Webflow: every asset (background photo, star logo, favicon, the Proxima
Nova webfont) is self-hosted under `static/`, and nothing references the Webflow
CDN, so the plan can be cancelled once DNS moves.

**The eras, such as they are.** Eleven commits, all inside eight days —
2026-07-27 to 2026-08-03, five in July and six in August. Three of them are the
site: the conversion itself (29 files, 3,359 insertions, in one commit on
07-27), the fleet bootstrap the same day (CI caller workflow, eslint, the
`/dev/a11y-fixtures` and `/dev/animate-in` audit routes), and the fleet smoke
suite on 07-31 (#1). Every commit after that is automation — the org Renovate
preset (#2), Renovate re-authenticating as the `reddoor-renovate` GitHub App
instead of an operator PAT (#4), and five dependency bumps on 08-03. So: built
in a sitting, then left alone while Renovate keeps it current. That is the
honest shape of it, and it is what a finished one-pager should look like.

**State as of this entry.** Branch `chore/work-journal`, cut from local `main`
at `d783be8`, tree clean, nothing of anyone's in flight. Local `main` is two
Renovate merges behind `origin/main` (#12, #13, 2026-08-10 and 08-12) and a
fetch shows the remote has moved further still, plus a `ci/run-on-staging`
branch nobody here has looked at — this checkout is stale, not divergent. The
README's launch checklist is still entirely unticked, and the log records no
DNS cutover, so whether the domain actually moved and the Webflow plan was
cancelled cannot be answered from inside this repo.

**What changed today.** `CLAUDE.md` now exists and carries "The work journal";
this file is the other half.

## 2026-10-05 — A DRAFT /privacy page and GA4 (G-1ZYB95TKC1) on 1836dig.com

The property (556936272) and its stream (`G-1ZYB95TKC1`, `https://1836dig.com/`) existed since 10-01, but the site carried no tag. The central `analytics-tag` recipe refuses a site with no `/privacy`, so the fleet page from reddoor-starter#165 came first, ported the way data-dynamiq#59 ported it the same day. The operator answered reddoor-maintenance's Operator decisions 73 "yes, before the legal review" for Data Dynamiq, and then extended that to this site and 29 Navy.

**This site's CSP is the difference from Data Dynamiq.** `kit.csp` here is SvelteKit's own option, and the recipe only knows how to extend the `createSvelteConfig` factory's `csp`, so it wrote the hook and printed the hosts to add by hand. The gate spec came first and was red: served as `1836dig.com` and as `www.1836dig.com`, the build requested no gtag at all. The tag ran and the browser refused the loader, which on a live site is a property that silently records nothing. After `script-src`, `img-src` and `connect-src` took reddoor-maintenance's `ANALYTICS_CSP` hosts, it went green. Removing the `script-src` host again turns both production-host tests red.

**The policy's service list comes from the CSP and the code together.** With a CSP present, a video host must be admitted and a font host must also be named in code. That gives: the contact form (the ingest action), Netlify, and GA4 once the hook exists. Fonts are self-hosted (`@fontsource` Baskervville and a local Proxima Nova), so no font line appears. Turnstile is decided at request time from `PUBLIC_TURNSTILE_SITE_KEY`.

**Two test lessons carried over.** "The notice is in view without scrolling" was the right test for Data Dynamiq's scrolling dialog, but here it was false and the page was fine: at 1280×800 the submit button itself sits below the fold, and the page scrolls by design. The test now asserts what matters here instead: once scrolled to, the notice is fully visible and starts less than 40px under the button. The site had no `@types/node`, which the ported specs and the build plugin need, and a JS `vite.config` cannot import a `.ts` plugin under `checkJs`, so it became `vite.config.ts`.

**Not done.** The legal name, privacy email and effective date render as placeholders, because none is in this repo or on the fleet row. The copyright line's "1836 Digital Investment Group" may be the legal name, but nobody has said so. No live GA hit can exist until the PR merges and deploys.

## 2026-10-06 — The privacy page names its owner and its effective date

The operator asked for the legal business name, privacy contact email and effective date to be filled from what could be found. The legal name is "1836 Digital Investment Group", from the site's copyright line and its former Webflow site name. The effective date is 2026-10-06, the day these values went live. The contact email stays a placeholder. The only address on file is a person's personal Gmail, which is not one to publish. No entity suffix (LLC, Inc.) is confirmed: California's bizfile search refuses automated requests, and web searches found no filing. So the name is the business's own public name, not a verified registration.

## 2026-10-06 — The privacy contact is the report recipient

The operator ruled that the policy's contact email is whoever receives this site's maintenance report. The stored row resolves that the same way the report sender does (`report_recipients_to`, falling back to `point_of_contact`, `src/reports/send/orchestrate.ts:216` in reddoor-maintenance), and for this site it gives `benhalbach@gmail.com`. That replaces the value or placeholder from this morning's entry. The privacy test now asserts the `mailto:` link. It fails against the previous config and passes against this one.

## 2026-10-19 — SvelteKit 3 and adapter-netlify 7, on `staging`

Renovate opened `@sveltejs/kit` 3 (#28) and `adapter-netlify` 7 (#27) at 04:23Z, and both were red. Kit 3 stops at `prepare` with `config_file_unsupported`, and adapter 7 throws reading `assets` on kit 2.70.3, so neither can land alone. This is reddoor-maintenance P1-53, and per its Operator decisions 113 the change lands on a new `staging` branch, cut from `main` at `18906e2`; only the operator promotes it to `main`.

**The port follows reddoor-starter#187 and vida-legacy-foundation#100, minus what this site does not have.** The config moved into `sveltekit.config.js`, which `vite.config.ts` passes to `sveltekit(...)` and `eslint.config.js` imports. Kit 3 no longer provides `$lib`, so it is in `alias`. The three variables the site reads are declared in `src/env.ts`, and every reader moved to `$app/env/*`. Measured here on a `vite preview` of the build with all three set: with `src/env.ts`, `/health` answered `ingestUrl:true, ingestToken:true, turnstile:true`; without it, all three `false`, from a green build. That is a contact form that silently stops delivering. `ClientInit` now comes from `@sveltejs/kit/hooks`, and `tsconfig.json` extends `$app/tsconfig` with its own `include`.

**`prerender.origin` was dropped, not moved.** Kit 3's replacement, `paths.origin`, is also the only origin its CSRF check accepts. Set to Netlify's `URL`, the form would answer 403 on the netlify.app host and on deploy previews. The starter carries a `productionOrigin` and `siteOrigin` to keep canonical URLs right. This site needs neither: every page has `prerender = false` and `robots.txt` is static, so no build output bakes an origin in.

**The one thing the worked examples did not cover was the privacy page.** `scripts/privacy-services.ts` read `kit.csp` and `kit.adapter` from `svelte.config.js`. With that file gone it would have read nothing, and the policy would have listed no Netlify. The site's own test caught it: pointing the plugin back at `svelte.config.js` turns "this site" red with `netlify: false`. It reads `sveltekit.config.js`, top-level, the same way the starter's does.

**The gate is a Playwright spec, `tests/kit-config.spec.ts`.** This repo has no vitest, and CI's `test:smoke` runs every spec, so a new runner would have been one more dependency for no gain. It reads the options kit itself validated off its plugin. Each of these turned it red: a `svelte.config.js` restored beside the new file (the dev server also refuses to start), a `$app/stores` import, `paths.origin` set, and `FORMS_INGEST_TOKEN` removed from `src/env.ts`.

## 2026-10-20 — `staging` recut, and Renovate on the staging flow (#37, `e1d18b6`, into `staging`)

P1-53's promotion merge deleted `staging`: `delete_branch_on_merge` removes a PR's head on merge, and `staging` had no ruleset to stop it. `main-gate` stayed on `main`, and it admits only a PR from `staging` or a Renovate patch or minor labelled `fast-track`. So the next lock-file maintenance or major would have failed it; none was open. `staging` was pushed back at `main`'s head (`9037725`, 19:31Z), and Netlify already listed it in `allowed_branches`.

#37 makes `renovate.json` extend `renovate-staging-flow` after `renovate-config`, as vida-legacy-foundation, 29-navy and beachfront-dentistry do. The preset sends majors and lock-file maintenance to `staging` and labels patches and minors into `main` `fast-track`. **It does nothing yet.** Renovate reads its config from the default branch, and this repo's `renovate.yml` sets no base or config path, so the file takes effect at the next promotion. The order is the operator's: the `staging` ruleset first (otherwise Renovate could automerge lock-file maintenance into an unprotected `staging`, and the promotion merge would delete `staging` again), then the promotion, then `main-gate` as a required check on `main`, which today requires only `ci / ci`.

The validator (`renovate-config-validator --strict`, renovate 44.172.1) passed the file and failed a copy carrying `nonsenseOption: true` with exit 1. It does not resolve presets, so the preset's existence was checked separately (HTTP 200). `main-gate` refused a probe PR into `main` from a non-staging head (reddoorla/1836dig#36, closed unmerged); its file is byte-identical here. No promotion has run under `main-gate` in this repo yet, so its pass on a `staging` head is still unobserved. The record for all three repos is reddoor-maintenance's `docs/journal/2026-10-20-1945-staging-recut-three.md`.

## 2026-10-21 — `main-gate` waits for the activity feed to reach the PR head (`claude/main-gate-activity-retry`, into `staging`)

`main-gate` proves that only `reddoor-renovate[bot]` pushed to a fast-track branch by reading the repository activity feed, and that feed is eventually consistent. On 2026-10-21 it listed nothing 22–24 seconds after Renovate created the branch for reddoorla/la-homelessness-initiative#65, a vite security patch, so the gate failed closed and the PR sat red until it was re-run by hand. The file here is now reddoor-maintenance's template from reddoorla/reddoor-maintenance#1625, byte for byte. It trusts the feed only once the newest entry is the PR's head commit and the feed lists a `branch_creation`, reading again for up to 60 seconds before it fails closed. Retrying merely until the feed was non-empty was the first draft, and review rejected it: a partly filled feed could show Renovate's creation without a stranger's later push. The stranger-pusher check is unchanged. `pull_request_target` runs `main`'s copy, so this takes effect at the next promotion. The test, the mutations and the live dry run are in reddoor-maintenance's `docs/journal/2026-10-21-1440-main-gate-activity-retry.md`.

## 2026-10-26 — `/privacy` gets its `<main>` landmark (`claude/eloquent-meitner-bwojr1`, into `staging`)

The fleet browser audit had stored `crossbrowser_ok = 0` and `mobile_ok = 0` for this site every night since `/privacy` merged (#24, 2026-10-06), and no other maintained site failed either check. The page was never broken: on chromium, firefox, webkit, Pixel 7 and iPhone 14 it loads with status 200, no page errors, no horizontal overflow and 3,340 characters of policy text. What it lacked was a landmark. The audit counts a route as rendering only when `main, [role=main]` is visible, and this site's layout is a bare `{@render children()}`, so the one `<main>` lived in the home page. The ported privacy page wrapped itself in a `<div>`. No other maintained site fails the check; that their layouts supply the `<main>` is likely but was not verified. The belief corrected: the brief arrived as "not rendering", and it was a missing landmark that the audit reports under a rendering name.

The wrapper `<div>` is now `<main>`, with the same classes. No CSS targets `main`, and each route still has exactly one. A Playwright test asserts one visible main landmark around the article. It failed on the old source (expected 1, received 0) and passes on the new. The audit's own runner, pointed at `vite dev` of this branch, scores `/` and `/privacy` ok on all ten engine and device checks; with the old source on the same server, `/privacy` fails all five. The evidence and the onset table are in reddoorla/reddoor-maintenance#1754.

Tried and dropped: restoring the lost space in "with your messageand is used to confirm…". Svelte trims the newline and indent at the start of the `{#if s.turnstile}` block, before "and is used", but the test build has no `PUBLIC_TURNSTILE_SITE_KEY`, so no CI test can see the clause. It is filed as #48 instead of riding this fix.

## 2026-10-27 — The privacy notice's 0–40 px gap under the submit button becomes "neither covers the other" (#52)

The fleet test audit (`reddoorla/reddoor-workspace` `audits/2026-10-26-fleet-test-audit/report.md`, batch D) flagged one test here: "the contact form carries the notice, unclipped, directly under its submit button" (now "… clear of its submit button", since the boxes may sit on any side) measured both `boundingBox`es and pinned the gap between the button's bottom and the notice's top to 0–40 px. That is a spacing value, which the template's rule keeps out of the gate, so the four lines went.

The audit's reviewer pointed out what went with them: nothing then checked that the notice does not overlap the CONTACT US button, since `toBeInViewport({ ratio: 1 })` does not see overlap and the kept `compareDocumentPosition` check is DOM order only. That is the bug a visitor would see, so the test now asserts it without a number: the button's and the notice's `getBoundingClientRect()` boxes do not intersect, edge compared with edge. The first version hit-tested each element's centre with `document.elementFromPoint`, and review 1 showed what that misses: `-mt-4` puts the notice's first line 16 px over the 46 px button (button bottom 741, notice top 725 at 1280×800) and the centre stays clear, so it passed; only `-mt-6` and beyond went red. With the boxes compared, `-mt-2`, `-mt-4` and `-mt-10` go red on the dev server, while `mt-0` (edges touching) and `mt-16` pass, and a production build (`vite build`) passes all six tests in the file. A notice pushed far below the button now passes, and that is a design call, not a defect.

## 2026-10-28 — /privacy gets a meta description, and a head test pins all three fleet rules (P1-86)

The fleet's nightly browser audit put 1836dig at Attention on 2026-10-28 with "page titles or meta descriptions missing or duplicated". Re-running maintenance's `browserAudit` against the live site at about 8:40am PT gave exactly one finding: `https://1836dig.com/privacy: missing meta description`. The privacy route came in with the fleet privacy rollout and set only a `<title>`; the home page already had both. The route now carries a description of the page (how the company handles what visitors send through the site), not of the business.

`tests/privacy/page.spec.ts` already pinned `/privacy`'s title and its noindex, but nothing tested a description or the audit's rules across routes, so `tests/seo/head.spec.ts` now applies the audit's own three rules (non-empty title, non-empty description, no shared title) to every route in the smoke manifest. It went red on `/privacy` before the fix. Two mutations were run against it: blanking the new description turned the per-route test red, and giving `/privacy` the home page's title turned the duplicate test red. The first draft read the description with a Playwright locator, which waits out the 30-second timeout when the tag is absent; it reads `document.head` directly now, and the spec runs in about five seconds. Review then pointed out that the spec read the head after hydration while the audit reads the server's HTML, so a description added only on the client would have passed here and failed the nightly; the spec now runs with JavaScript off.

## 2026-11-04 — The Search Console verification tag goes into `src/app.html` (`claude/search-console-verification`, into `staging`)

The PM cockpit listed 1836dig under Setup with "Search Console: no property matched 1836dig.com". The operator created the property on 11-04 and handed over an HTML-tag token, so this is the site-launch runbook's step 9 (maintenance `docs/runbooks/site-launch.md`). Before the change, `curl -sL https://1836dig.com/ | grep -c google-site-verification` read 0 on the apex, which is the primary host: `https://www.1836dig.com/` answers 301 to it.

The tag sits in `src/app.html`'s `<head>` rather than the home page's `<svelte:head>`, so every page carries it and nothing depends on a route's component rendering. The home route is not prerendered (it hosts the form action), so the server-rendered response is what Google reads, and `tests/seo/search-console.spec.ts` loads `/` with JavaScript off and asserts the head holds exactly one `google-site-verification` tag, with exactly this token. Two mutations, each run against the spec: deleting the tag turned it red, and changing one letter of the token (`vNgLl` → `vNgLL`) turned it red; restored, it passed, and the full Playwright suite read 63 passed.

The tag does nothing until it is on production and the operator presses Verify, which needs the operator's `staging` → `main` promotion first. Recording `search_console_property` on the Turso row and the re-check are maintenance-side and go in the workspace journal.

## 2026-12-03 — The smoke config passes `--bypass-lock` to vite 8.4 (reddoorla/reddoor-maintenance#2317)

vite 8.4.0 refuses a second `vite dev` for the same project, whatever the port: "Found another Vite dev process for this project at http://localhost:5173/ ... Pass --bypass-lock". This site's `playwright.config.ts` carries the smoke-suite recipe's R1.1 block, which replaces the shared base's `webServer` whenever `REDDOOR_SMOKE_PORT` is set, so the fix maintenance made in its base and template (reddoorla/reddoor-maintenance#2315, reddoorla/reddoor-maintenance#2316) never reached it. The config now carries the template's inline `viteHasCommandLock()` and appends ` --bypass-lock` only when the site's own `node_modules/vite` is 8.4 or later; vite 8.3 rejects the flag (`CACError: Unknown option --bypassLock`), so it follows the installed version.

Measured on `staging` (vite 8.4.0) with an unflagged `pnpm vite:dev` up on 5173: `reddoor-maint audit --only smoke` (maintenance 0.122.0 built from source) failed in 4 s before the change, on the lock, and passed after it ("suite green", 11 s; 64 Playwright tests). Three mutations, each run with the dev server up: removing `${lockBypass}` from the command and making the check always false both failed on the lock again; making it always true with vite 8.3.8 swapped in failed with `Unknown option --bypassLock`. With 8.3.8 and the real check, the command carried no flag and the suite passed (64), as before.

Nothing changes in CI: the fleet CI caller runs `pnpm test:smoke` without `REDDOOR_SMOKE_PORT`, so it never reaches this branch. The nightly central smoke run does set it, and on 8.4 its command now carries the flag; its fresh clone has no second vite, and the bypass skips writing the lock as well as checking it, so the outcome is the same. `reuseExistingServer: !process.env.CI` is left as it was, though the recipe's current template says `false`: that is a separate change, not this one.

## 2026-12-10 — `main` merged into `staging` so the `cross-spawn` fix can be promoted (branch `claude/bring-main-cross-spawn-2026-12-10`)

The 12-10 cockpit flagged this site with one critical and two high advisories, all three in `cross-spawn` (GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh, GHSA-w3gc-668g-rf8f; Windows-only command and argument injection), reached only through `eslint` in dev tooling. The card asked for a pnpm override. Measured first, it was not needed: `staging`'s lockfile already resolved `cross-spawn` 7.1.2 (Renovate's 12-01 lock-file maintenance), which clears all three (fixed `>=7.1.1`), and only `main` still had 7.0.6. The staging-flow preset sends lock-file maintenance to `staging`, so a transitive fix reaches `main`, which the nightly audits, only through a promotion. The belief corrected: "still present after the lockfile window" did not mean Renovate had failed. It meant the window's output was waiting on `staging`. The operator chose promotion over an override (reddoor-workspace `decisions/2026-12-10-1817-cross-spawn-fixed-on-staging-awaits-promotion.md`).

This merge is the bring-main step before that promotion: `main` 81d52a3 into `staging` cb2a827 by maintenance's `scripts/staging-bring-main.mjs` (it checks that no dependency went back a version on either side, and found none). Re-resolving the lockfile also took 36 package versions that neither branch had, newer in-range releases from the registry, among them `@sveltejs/kit@3.5.2`, `rolldown@1.5.0`, `typescript-eslint@8.75.0`, `vite@8.4.2`. They reach production with the promotion, and this PR's CI and the staging deploy are where they are first exercised. From `main` the merge brings `.github/workflows/renovate.yml`, `pnpm-lock.yaml`. On the merged tree `cross-spawn` is 7.1.2 only, and neither `pnpm audit` nor `pnpm audit --prod` reports any `cross-spawn` advisory. Three moderates remain in the full audit and are out of this card's scope. The promotion PR to `main` is the operator's to merge.

## 2026-12-10 — Privacy policy final: DRAFT flag cleared (`claude/privacy-final`, into `staging`)

The lawyer's review of the shared privacy policy came back on 12-10 with nothing wrong in it, and the operator's decision (workspace `decisions/2026-12-10-1959-privacy-lawyer-wording-roalson-values-and-gate.md`, answer 2(a)) is to drop the draft state. `PRIVACY_POLICY_DRAFT` in `src/lib/privacy/policy.ts` is now `false`, which is the one switch behind three things: the amber "DRAFT: this policy has not yet been reviewed by a lawyer" banner, the page's `<meta name="robots" content="noindex">`, and the `draft` and `noindex` values the `+page.server.ts` load hands the page. For a visitor, the banner is gone and /privacy is indexable like the rest of the site. Nothing else in `src` or `tests` reads the flag. This site has no sitemap, and its `static/robots.txt` (`Allow: /`) does not name /privacy, so neither needed a change.

Two tests in `tests/privacy/page.spec.ts` pinned the old state through the real flag, and they were the only ones: the first test is retitled "renders the final policy, indexable, with this site's services", and its `robots` assertion now expects no such meta tag (count 0) where it expected `noindex`, and its banner assertion expects `privacy-draft` absent (count 0) where it expected it visible. Every other assertion in the file is untouched. The repo has no unit-test runner (no vitest script), so the checks were the Playwright suite: `tests/privacy/page.spec.ts` 7 passed, and the full suite 65 passed, both with the flag at `false`. Mutation: with the flag back at `true`, the retitled test went red (`toHaveCount` on the banner or robots meta) and the other six stayed green, then the flag was restored and the file passed 7 of 7 again.

## 2026-12-19 — The privacy page's Turnstile clause keeps its space ("your message and is used", not "messageand")

Ported from reddoorla/reddoor-starter#263. Svelte 5 trims whitespace at a block's edge, so the line break between `{#if s.turnstile}` and "and" vanished, and with Turnstile on a visitor read "goes to Reddoor with your messageand is used to confirm the form came from a real browser". "message" now sits inside both branches, so the space is inside a text node; the lawyer's wording is otherwise unchanged. This repo has no unit test for the page; the check is the deploy preview's rendered text.

## 2026-12-22 — Rendered pages now send the baseline security headers (`claude/f04-ssr-security-headers`, into `staging`)

Found in the Reddoor-wide review (workspace `audits/2026-12-22-reddoor-wide-review/F04/`). `netlify.toml` has carried a `/*` headers block since the conversion, and it read as if the whole site were covered. It was not: Netlify applies `[[headers]]` to files its CDN serves, and every page here is rendered by a function (`prerender = false`). Measured on production at about 11:20am PT 12-22 with `curl -sI`: `/` and `/privacy` sent `strict-transport-security: max-age=31536000`, `x-content-type-options: nosniff` and the CSP, and none of `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` or `Cross-Origin-Opener-Policy`; `/robots.txt`, `/favicon.png` and the font, which the CDN serves, sent the other five. HSTS is less clear than the other five: `/favicon.png` sent the two-year `preload` value, but a second read of `/robots.txt` at about 11:31am PT (a stale-revalidated cache hit) came back with Netlify's one-year default, so Netlify's edge writes its own HSTS on some responses even on the custom domain. The static files are the control that the rules are deployed. Framing was still refused on the pages by the CSP's `frame-ancestors 'self'`, so nothing was open; the gap was the referrer and permissions policies and COOP, and possibly the document's HSTS value.

`src/hooks.server.ts` now sets the same six on every response that reaches `handle`. One response does not: kit refuses a cross-site form POST with a plain-text 403 before `handle` runs, and that 403 still carries only Netlify's two (measured on the deploy preview by the review). The values are written out in the hook, not read from `netlify.toml` at run time, because the function bundle does not ship that file. `tests/security/headers.spec.ts` holds the two lists together instead: it parses the `/*` block out of `netlify.toml` and asserts the status and each name and value on `/`, `/privacy`, `/health` and a 404, with Playwright's `request` fixture and no browser. Its first test pins the parser to exactly six names, so an empty read cannot pass the rest on nothing.

Before the hook existed the four route tests were red and the parser test green. Three mutations, each run against the spec and each red: removing COOP from the hook (4 failed), changing `Referrer-Policy` in `netlify.toml` to `no-referrer` (4 failed), and skipping the headers when the status is 400 or more (the 404 test failed alone). `pnpm lint`, `pnpm check` (0 errors) and `pnpm build` pass, and the Playwright suite passed: 49 in this container before the review's changes, 70 in CI on the same head (run on `0c3d207`).

On the deploy preview (`deploy-preview-93--1836dig.netlify.app`) `/`, `/privacy`, `/health` and a 404 each sent all six, once each. The preview cannot say whether the hook's HSTS value survives: on `netlify.app` hosts Netlify writes `max-age=31536000; includeSubDomains; preload` on everything, CDN files included. Only `curl -sI https://1836dig.com/` after the promotion answers that, so this entry does not claim the HSTS value is fixed; the other five are.

The same split almost certainly holds on every fleet site whose pages are not prerendered (data-dynamiq's `hooks.server.ts` says so in a comment); that is in the review's findings, not in this PR.

## 2026-12-26 — The config gate catches four more mistakes (`claude/issue-cleanup-16`, into `staging`)

Four review minors on `tests/kit-config.spec.ts`, #31, #32, #33 and #35. Tests only; the site is unchanged. The origin check now runs as a Netlify production build does (`NETLIFY`, `CI`, `CONTEXT`, `NODE_ENV`), because an origin set only there passed before and would have made kit refuse form posts from every host but one. It looks at `paths.origin` alone, so an unrelated `paths: { relative: false }` no longer turns it red. The CSP check covers GA4's `connect-src` and `img-src` hosts, read from maintenance's own `ANALYTICS_CSP`. The guard that refuses `/dev` fixtures on Netlify has a test, with a control for each variable alone. `env?.NAME` counts as a read.

Each was watched red with its defect put back; the table is in the PR.

## 2027-01-01 — The fleet's current tools, configs, gate and heading font (`chore/tools-0127-and-gate`, into `staging`)

`@reddoorla/maintenance` goes from 0.104.1 to 0.127.0. From that version on, a stored message sends Google Analytics one `generate_lead` event with the form's type ("contact") and nothing the visitor wrote. The privacy page lists what Analytics measures, so it now says: "It also counts when a contact form is sent, but not what you write in it." The operator approved the sentence for every site that sends the event (reddoor-workspace `decisions/2026-12-29-2145-julia-privacy-lead-event.md`). The page is dated January 4, 2027, the day the promotion is meant to merge; if it slips, the date moves first.

`main-gate.yml` is the current shared template (reddoorla/reddoor-maintenance#1897). `.gitignore`, `.prettierignore` and a new `lighthouserc.json` match the shared versions, and `eslint.config.js` calls the shared config instead of spelling the same rules out (reddoorla/reddoor-maintenance#1007). ESLint finds nothing new.

`@fontsource/baskervville`, the heading's font, goes from 5 to 6. Version 6 ships a re-cut file (17,392 bytes against 18,088) and drops the old `.woff` copy. Screenshots of `/` and `/privacy` on both versions at 1280, 900 and 390 differ by 0 pixels. TypeScript 7 and `@types/node` 26 stay behind by earlier fleet decisions.

## 2027-01-01: a send that gets no answer keeps what was typed (`fix/keep-message-on-dropped-send`, into `staging`)

When the connection drops while the form is sending, SvelteKit hands the form an
`error` result, and applying one swaps the whole page for "500 Internal Error".
The visitor lost the address and was told nothing useful. Reproduced in a
browser on this site's production build by cutting the POST: the form was gone
and nothing had been sent. The page now stays as it is, with everything typed
still in it, and says "We couldn't send that. Check your connection and try
again." Pressing send again with the connection back delivered the message once,
whole.

Focus moves to the error, which is the form's first row. Before, a refused send
moved nothing. An old error is taken away while a new send is running, so the
same words are announced again.

The fix came from reddoorla/reddoor-starter (#284). The browser test cuts the
POST; putting the old line back turns it red. The layout now sets
`data-hydrated`, as the sister sites do, because a click before the script is
ready posts the form natively and the test could not tell the two apart.

The same PR gives the email box its focus ring back. It carried
`focus:outline-none`, so a visitor using the keyboard saw only the text cursor
there. It now gets the browser's own ring, like every other control on the page.
Browsers ring a text box after a click or a tap too, which every visitor would
have seen, so the page drops the ring until Tab is pressed again. That
needs the script: someone who clicks the box in the first second or so, before it
runs, sees the ring until their next click.
