export const editColor = $state({obj: null})
export const editMode = $state({mode: false})

/** 
 * @param {Array} array
*   @param {string} id
*/
export function findElementInArray(array, id){
    const element = array.find(e => e.id === id)
    if (element){
        return element
    }
    return null
}

export function exportJson(array, jsonName){
    const json = JSON.stringify(array, null, 2)

    const blob = new Blob([json], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = jsonName;
    a.click();

    URL.revokeObjectURL(url);
}