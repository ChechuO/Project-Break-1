export async function copiarCampoId(idCampo) {
    const valor = document.getElementById(idCampo);
    await navigator.clipboard.writeText(valor.textContent);
}
