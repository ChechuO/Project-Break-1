export async function copiarCampo(idCampo) {
    const valor = document.getElementById(idCampo);
    await navigator.clipboard.writeText(valor.textContent);
}
