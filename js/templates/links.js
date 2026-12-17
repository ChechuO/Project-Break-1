/**
 * Renderiza el panel de enlaces y carga los registros guardados en el navegador.
 */
export const pintarGeneradorLinks = () => {
    const panelLinksSelect = document.querySelector('#panelLinks');
    if (!panelLinksSelect) return;
    const linksGuardados = JSON.parse(localStorage.getItem('links'));
    const html = `
                <div class="fondoPaneles">
                    <h2>Enlaces de interes</h2>
                    <input class="inputAddLink" type="text" id="inputAddNombre" placeholder="Nombre del enlace" />
                    <input class="inputAddLink" type="text" id="inputAddLink" placeholder="URL" />
                    <button class="botonAddLink" id="botonAddLink" type="button">Añadir enlace</button>
                    <div class="contenedorLinks">
                    </div>
                </div>
    `;
    panelLinksSelect.innerHTML = html;
    if (linksGuardados) {
        linksGuardados.forEach((link) => generarHtmlLink(link.nombre, link.url, link.id));
    }
};

/**
 * Añade una fila de enlace al contenedor del panel.
 * @param {string} nombre Texto que identifica el enlace.
 * @param {string} url Dirección web del enlace.
 * @param {string} id Identificador único de la fila.
 */
const generarHtmlLink = (nombre, url, id) => {
    const contenedorLinksSelect = document.querySelector('.contenedorLinks');
    const html = `
            <div class="linkContainer" id ="${id}">
                <a class="link" href="${url}" target="_blank" rel="noopener noreferrer">${nombre}</a>
                <button class="botonLink" type="button" data-accion="copiar" aria-label="Copiar enlace">
                    <svg viewBox="0 0 24 24">
                        <rect x="8" y="8" width="12" height="13" rx="2" />
                        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3" />
                    </svg>
                </button>
                <button
                    class="botonLink"
                    type="button"
                    data-accion="borrar"
                    data-id="${id}"
                    aria-label="Borrar enlace">
                    <svg viewBox="0 0 24 24">
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                    </svg>
                </button>
            </div>
    `;
    contenedorLinksSelect.innerHTML += html;
};

/**
 * Valida y guarda el enlace de los campos del panel, y lo muestra en la lista.
 */
export const guardarLinks = () => {
    const inputNombre = document.getElementById('inputAddNombre');
    const inputUrl = document.getElementById('inputAddLink');
    const nombre = inputNombre.value.trim();
    const valorUrl = inputUrl.value.trim();

    inputNombre.value = '';
    inputUrl.value = '';

    if (!nombre) {
        alert('Escribe un nombre para el enlace.');
        return;
    }

    let urlParseada;
    try {
        urlParseada = new URL(valorUrl);
    } catch {
        alert('Introduce una dirección válida');
        return;
    }

    if (!['http:', 'https:'].includes(urlParseada.protocol)) {
        alert('El enlace debe empezar por http:// o https://');
        return;
    }

    const url = urlParseada.href;

    let id;
    do {
        id = `link-${crypto.randomUUID()}`;
    } while (document.getElementById(id));

    const link = {
        nombre: nombre,
        url: url,
        id: id,
    };

    let linksGuardados = JSON.parse(localStorage.getItem('links'));
    if (!linksGuardados) linksGuardados = [];

    linksGuardados.push(link);

    localStorage.setItem('links', JSON.stringify(linksGuardados));
    generarHtmlLink(nombre, url, id);
};

/**
 * Elimina un enlace del DOM y de localStorage.
 * @param {string} id Identificador del enlace que se eliminará.
 */
export const borrarLinks = (id) => {
    const elementoBorrar = document.getElementById(id);
    elementoBorrar.remove();

    let linksGuardados = JSON.parse(localStorage.getItem('links'));
    const enlacesActualizados = linksGuardados.filter((link) => link.id !== id);
    localStorage.setItem('links', JSON.stringify(enlacesActualizados));
};
