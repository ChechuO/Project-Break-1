import { generarHeader } from './templates/header.js';
import { generarFooter } from './templates/footer.js';
import { pintarReloj } from './templates/reloj.js';
import { pintarTiempo } from './templates/tiempo.js';
import { TiempoNoDisponible } from './templates/tiempoNoDispinible.js';
import { copiarCampoId } from './utils/copiar.js';
import { pintarGenerador } from './templates/generador.js';
import { pintarPassword } from './templates/generador.js';
import { pintarGeneradorLinks } from './templates/links.js';
import { guardarLinks } from './templates/links.js';
import { borrarLinks } from './templates/links.js';

const headerSelect = document.querySelector('#header');
const footerSelect = document.querySelector('#footer');

headerSelect.innerHTML = generarHeader();
footerSelect.innerHTML = generarFooter();

pintarReloj();
setInterval(pintarReloj, 1000);
pintarGenerador();

/**
 * Muestra un estado de error si no se pueden obtener los datos meteorológicos.
 * @param {unknown} error Error producido al cargar el tiempo.
 */
const mostrarErrorTiempo = (error) => {
    console.error('No se pudo mostrar el tiempo:', error);
    TiempoNoDisponible();
};
pintarTiempo().catch(mostrarErrorTiempo);

const botonGenerarPassword = document.querySelector('#botonGenerarPassword');

/**
 * Genera una contraseña cuando se pulsa el botón correspondiente.
 */
const generarPasswordDesdeBoton = () => {
    pintarPassword();
};

if (botonGenerarPassword) {
    botonGenerarPassword.addEventListener('click', generarPasswordDesdeBoton);
}

const botonCopiarPassword = document.querySelector('#botonCopiarPassword');

/**
 * Copia al portapapeles la contraseña mostrada.
 */
const copiarPasswordDesdeBoton = () => {
    copiarCampoId('passwordGenerada');
};

if (botonCopiarPassword) {
    botonCopiarPassword.addEventListener('click', copiarPasswordDesdeBoton);
}

pintarGeneradorLinks();

const botonAddLink = document.querySelector('#botonAddLink');

/**
 * Guarda el enlace escrito en el panel.
 * @returns {void}
 */
const guardarLinkDesdeBoton = () => {
    guardarLinks();
};

if (botonAddLink) {
    botonAddLink.addEventListener('click', guardarLinkDesdeBoton);
}

const panelLinks = document.querySelector('#panelLinks');

/**
 * Gestiona las acciones de copiar y borrar en las filas de enlaces.
 * @param {MouseEvent} event Evento de clic dentro del panel.
 */
const gestionarClickPanelLinks = async (event) => {
    if (!(event.target instanceof Element)) return;

    const boton = event.target.closest('.botonLink');
    if (!boton) return;

    if (boton.dataset.accion === 'borrar' && boton.dataset.id) {
        borrarLinks(boton.dataset.id);
        return;
    }

    if (boton.dataset.accion === 'copiar') {
        const href = boton.closest('.linkContainer')?.querySelector('.link')?.href;
        if (!href) return;

        try {
            await navigator.clipboard.writeText(href);
        } catch (error) {
            console.error('No se pudo copiar el enlace:', error);
        }
    }
};

if (panelLinks) {
    panelLinks.addEventListener('click', gestionarClickPanelLinks);
}
