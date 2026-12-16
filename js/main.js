import { generarHeader } from './templates/header.js';
import { generarFooter } from './templates/footer.js';
import { pintarReloj } from './templates/reloj.js';
import { pintarTiempo } from './templates/tiempo.js';
import { TiempoNoDisponible } from './templates/tiempoNoDispinible.js';
import { copiarCampo } from './utils/copiar.js';
import { pintarGenerador } from './templates/generador.js';
import { pintarPassword } from './templates/generador.js';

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
        copiarCampo('passwordGenerada');
    });
}
