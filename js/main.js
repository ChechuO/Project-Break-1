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

pintarTiempo().catch((error) => {
    console.error('No se pudo mostrar el tiempo:', error);
    TiempoNoDisponible();
});

const botonGenerarPassword = document.querySelector('#botonGenerarPassword');
if (botonGenerarPassword) {
    botonGenerarPassword.addEventListener('click', () => {
        pintarPassword();
    });
}
const botonCopiarPassword = document.querySelector('#botonCopiarPassword');
if (botonCopiarPassword) {
    botonCopiarPassword.addEventListener('click', () => {
        copiarCampoId('passwordGenerada');
    });
}

pintarGeneradorLinks();

const botonAddLink = document.querySelector('#botonAddLink');
if (botonAddLink) {
    botonAddLink.addEventListener('click', () => {
        guardarLinks();
    });
}

const panelLinks = document.querySelector('#panelLinks');
if (panelLinks) {
    panelLinks.addEventListener('click', async (event) => {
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
    });
}
