<script lang="ts">
  import "@fontsource/baskervville/400.css";
  import "../app.css";
  import { onMount } from "svelte";

  let { children } = $props();

  // Positive evidence for tests that the page's client code has run: a child's
  // onMount runs before this one.
  onMount(() => document.documentElement.setAttribute("data-hydrated", ""));
</script>

{@render children?.()}
