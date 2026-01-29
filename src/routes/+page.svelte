<script>
    import Card from './Card.svelte';
    import CreateCardForm from './CreateCardForm.svelte';
    let colorObjArray = $state([]);
    import {editColor, editMode, exportJson } from '$lib/shared.svelte.js'


    /** @type {HTMLInputElement} */
    let file;


    /** @param {Event & { currentTarget: HTMLInputElement }} e */
    async function load(e) {
      const input = e.currentTarget;
      const text = await input.files[0].text();
      colorObjArray = JSON.parse(text);
    }


</script>

<style>
  :global(body) {
    min-height: 100vh;
    background: radial-gradient(1200px 600px at 50% 0%, rgba(124, 58, 237, 0.18), transparent 60%),
                linear-gradient(to bottom, rgba(2, 6, 23, 1), rgba(15, 23, 42, 1));
  }
</style>

<div class="min-h-screen">
  <header class="sticky top-0 z-10 backdrop-blur bg-base-100/70 border-b border-base-200">
    <div class="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between gap-4">
      <div class="min-w-0">
        <h1 class="text-xl font-semibold leading-tight truncate">Color Cards</h1>
        <p class="text-sm opacity-70">
          {colorObjArray.length} {colorObjArray.length === 1 ? 'color' : 'colors'}
        </p>
      </div>
      {#if colorObjArray.length > 0}
        <button
        type="button"
        onclick={() => exportJson(colorObjArray, "colors.json")}
        class="btn btn-primary btn-sm rounded-xl"
      >
        Download JSON
      </button>
      {/if}
      <button onclick={() => file.click()} type="button" class="btn btn-primary btn-sm rounded-xl">Import JSON</button>

      <input type="file" bind:this={file} accept=".json" hidden onchange={load}>

      
    </div>
  </header>
  <main class="mx-auto max-w-6xl px-4 py-6 space-y-6 flex flex-col items-center">
    <section class="w-max card bg-base-100 shadow-lg rounded-3xl">
      <div class="card-body">
        <CreateCardForm cardArray={colorObjArray} />
      </div>
    </section>

    <section>
      {#if colorObjArray.length < 1}
        <div class="card bg-base-100/60 border border-base-200 rounded-3xl">
          <div class="card-body items-center text-center py-12">
            <p class="text-2xl font-semibold">No colors</p>
            <p class="text-sm opacity-70">Create one using the form above.</p>
          </div>
        </div>
      {:else}
        <div class="flex flex-row justify-center items-center flex-wrap gap-10">
          {#each colorObjArray as color}
            <Card cardArray={colorObjArray} props={color} />
          {/each}
        </div>
      {/if}
    </section>
  </main>
</div>

