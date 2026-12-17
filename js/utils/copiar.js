/**
 * Copia el texto de un elemento del DOM al portapapeles.
 * @param {string} idCampo ID del elemento cuyo texto se copiará.
 */
export async function copiarCampoId(idCampo) {
    const valor = document.getElementById(idCampo);
    await navigator.clipboard.writeText(valor.textContent);
}
