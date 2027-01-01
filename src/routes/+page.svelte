<script lang="ts">
  import { enhance } from "$app/forms";
  import TurnstileWidget from "$lib/components/TurnstileWidget.svelte";
  import PrivacyNotice from "$lib/components/PrivacyNotice.svelte";
  import { PRIVACY_PATH } from "$lib/privacy/policy";
  import type { ActionData, PageData } from "./$types";

  let { data, form }: { data: PageData; form: ActionData } = $props();

  let submitting = $state(false);

  const SEND_ERROR =
    "We couldn't send that. Check your connection and try again.";
  /** Set when a send ends in an error instead of the action's own answer (a
   *  dropped connection, a proxy's error page, a crash). Applying that result
   *  would swap the page, and the typed address with it, for the error page. */
  let sendError = $state("");
  // Gone while a send is in flight, so the same words are announced again.
  const error = $derived(submitting ? "" : sendError || form?.error);

  /** Focused on a failed send, so a keyboard or screen-reader visitor lands on
   *  the reason rather than on a button that was disabled while sending. */
  let errorEl = $state<HTMLElement | null>(null);
  $effect(() => {
    if (error) errorEl?.focus();
  });

  // Browsers ring a text box after a click or a tap too. Here only the
  // keyboard gets the ring.
  let usingPointer = $state(false);
  // On keyup too: a Tab in from the address bar or a frame is pressed elsewhere.
  const onTab = (e: KeyboardEvent) => {
    if (e.key === "Tab") usingPointer = false;
  };
</script>

<svelte:window
  onpointerdown={() => (usingPointer = true)}
  onkeydown={onTab}
  onkeyup={onTab}
/>

<svelte:head>
  <title>1836 Digital Investment Group</title>
  <meta name="description" content="1836 Digital Investment Group" />
</svelte:head>

<div class="bg-hero flex min-h-svh flex-col">
  <main
    class="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center"
  >
    <h1
      class="font-heading text-cream text-[30px] leading-[40px] tracking-[5px] md:text-[55px] md:leading-[85px] md:tracking-[10px]"
    >
      1836 DIGITAL INVESTMENT GROUP
    </h1>

    <img
      src="/images/star-1000.png"
      srcset="
        /images/star-500.png   500w,
        /images/star-800.png   800w,
        /images/star-1000.png 1000w
      "
      sizes="(max-width: 767px) 80vw, 440px"
      width="1000"
      height="1000"
      alt=""
      class="mt-4 w-[80vw] max-w-[440px]"
    />

    <div class="mt-8 w-full max-w-sm">
      {#if form?.success}
        <p role="status" class="font-body font-light text-white">
          Thank you! Your submission has been received!
        </p>
      {:else}
        <form
          method="POST"
          class="flex flex-col items-center"
          use:enhance={() => {
            submitting = true;
            sendError = "";
            return async ({ result, update }) => {
              if (result.type === "error") sendError = SEND_ERROR;
              else await update();
              submitting = false;
            };
          }}
        >
          {#if error}
            <p
              bind:this={errorEl}
              role="alert"
              tabindex="-1"
              class="font-body mb-4 bg-[#ffdede] px-4 py-2 font-light text-black"
            >
              {error}
            </p>
          {/if}

          <!-- Anti-bot: per-request timing token + a hidden honeypot. Naive bots
               fill the honeypot; a too-fast fill is caught by the timing screen. -->
          <input type="hidden" name="ts" value={data.formTs} />
          <input
            type="text"
            name="bot-field"
            tabindex="-1"
            autocomplete="off"
            aria-hidden="true"
            class="hidden"
          />

          <label for="email" class="font-body text-cream font-light">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            required
            maxlength="256"
            autocomplete="email"
            class="font-body text-cream border-cream w-60 border-0 border-b-2 bg-transparent pb-1 text-center text-xl font-light {usingPointer
              ? 'outline-none'
              : ''}"
          />

          <!-- Optional Cloudflare Turnstile (dark until PUBLIC_TURNSTILE_SITE_KEY
               is set). Injects its hidden cf-turnstile-response input into this
               form; verification runs centrally in the dashboard. -->
          <TurnstileWidget />

          <button
            type="submit"
            disabled={submitting}
            class="font-body text-cream border-cream hover:bg-cream/10 mt-6 cursor-pointer border bg-transparent px-[15px] py-[10px] font-light tracking-wider disabled:opacity-60"
          >
            {submitting ? "PLEASE WAIT..." : "CONTACT US"}
          </button>

          <PrivacyNotice />
        </form>
      {/if}
    </div>
  </main>

  <footer class="font-body text-cream/70 pb-4 text-center text-sm font-light">
    © {new Date().getFullYear()} 1836 Digital Investment Group ·
    <a href={PRIVACY_PATH} class="hover:text-cream underline">Privacy Policy</a>
  </footer>
</div>
