<script>
    let {cardArray, props} = $props()
    import {editColor, editMode, findElementInArray} from '$lib/shared.svelte.js'

    /** @param {Array} array
    *
    */

    function deleteCard(array, id){
        const index = array.findIndex(obj => obj.id == id);
        if(index !== -1){
            array.splice(index, 1)
        };
    }

    /** @param {Array} array
    *   @param {string} id
    */
    function editCard(array, id){
        let selectedCard = findElementInArray(array, id)
        console.log($state.snapshot(selectedCard));
        if (selectedCard){
            console.log("Card found!")
            editColor.obj = selectedCard
            editMode.mode = true
        }
    }

</script>

<div class="card w-80 bg-base-100 shadow-lg rounded-3xl overflow-hidden">
  <!-- Header -->
  <div class="card-body pb-3">
    <div class="flex items-start justify-between gap-3">
      <div class="min-w-0">
        <h1 class="text-lg font-semibold leading-tight truncate">
          {props.name}
        </h1>
        <p class="text-xs opacity-60">
          ID: {props.id}
        </p>
      </div>

      <div class="flex gap-1">
        <button
          type="button"
          onclick={() => editCard(cardArray, props.id)}
          class="btn btn-ghost btn-sm btn-square"
          aria-label="Edit"
          title="Edit"
        >
          ✏️
        </button>
        <button
          type="button"
          onclick={() => deleteCard(cardArray, props.id)}
          class="btn btn-ghost btn-sm btn-square hover:text-error"
          aria-label="Delete"
          title="Delete"
        >
          ❌
        </button>
      </div>
    </div>
  </div>

  <!-- Color preview (media) -->
  <div class="px-4">
    <div class="h-40 rounded-2xl border border-base-300 shadow-sm" style="background-color: {props.color};"></div>
  </div>

  <!-- Description -->
  <div class="card-body pt-4">
    <p class="text-sm text-base-content/80 leading-relaxed">
      {props.description}
    </p>
  </div>
</div>



