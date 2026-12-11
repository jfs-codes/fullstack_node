<script>
  import Colors from "./components/Colors/Colors.svelte";
  import Register from "./components/Reigster/Register.svelte";
</script>

{#if true}
  <Register />
{:else}
  <Colors />
{/if}
