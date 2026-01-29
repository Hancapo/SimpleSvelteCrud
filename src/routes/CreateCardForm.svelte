<script>
    /** 
     * @type {Array}
    */
    let {cardArray} = $props();

    let prev = false;
    let card = $state({
        id: '',
        name: '',
        color: '#ffffff',
        description: ''
    }
    )
    import {editColor, editMode, findElementInArray} from '$lib/shared.svelte.js'
        $effect(() => {
            console.log('Edit mode:' + editMode.mode)
        if (!prev && editMode.mode === true){
            card.name = editColor.obj.name;
            card.color = editColor.obj.color;
            card.description = editColor.obj.description;
            card.id = editColor.obj.id;
        }
    })

    /**@param {Array} list*/
    function createCard(list){
        if(card.name === '' || card.description === ''){
            alert("Name or description is empty, please fill those.")
        }
        else {
            const newColor = {
                id: crypto.randomUUID(),
                name: card.name,
                color: card.color,
                description: card.description
            };
            list.push(newColor);
            clearCard();
            editMode.mode = false;
        };
    }

    function updateCard(cardArray, cardo){
        if(editMode.mode === true){
            let el = findElementInArray(cardArray, cardo.id);
            if(el){
                el.name = cardo.name;
                el.description = cardo.description;
                el.color = cardo.color;
                clearCard();
            }
        };
        editMode.mode = false;
    }



    function clearCard(){
        card.name = '';
        card.color = '#ffffff';
        card.description = '';
    }
</script>


<div class="w-full max-w-sm">
  <form class="card bg-base-100 shadow-lg rounded-3xl">
    <div class="card-body gap-4">

      <!-- Name -->
      <div class="form-control">
        <label class="label" for="name">
          <span class="label-text font-medium">Name</span>
        </label>
        <input
          id="name"
          type="text"
          required
          bind:value={card.name}
          class="input input-bordered rounded-xl"
          placeholder="e.g. Red"
        />
      </div>

      <!-- Color -->
      <div class="form-control">
        <label class="label" for="color">
          <span class="label-text font-medium">Color</span>
          <span class="text-xs font-mono opacity-70">{card.color}</span>
        </label>

        <div class="rounded-2xl mt-2" style="background-color: {card.color};">
        <input
                id="color"
                type="color"
                bind:value={card.color}
                class="opacity-0 h-10 w-full rounded-xl border border-base-300 cursor-pointer bg-transparent p-0"
                />
        </div>

        
      </div>

      <!-- Description -->
      <div class="form-control">
        <label class="label" for="description">
          <span class="label-text font-medium">Description</span>
        </label>
        <input
          id="description"
          type="text"
          required
          bind:value={card.description}
          class="input input-bordered rounded-xl"
          placeholder="A nice looking color..."
        />
      </div>

      <!-- Action -->
      <button
        type="button"
        onclick={() => editMode.mode ? updateCard(cardArray, card) : createCard(cardArray)}
        class="btn rounded-xl mt-2 w-full {editMode.mode ? 'btn-success' : 'btn-primary'}">
        {editMode.mode ? "Save" : "Create"} Color Card
      </button>

    </div>
  </form>
</div>
