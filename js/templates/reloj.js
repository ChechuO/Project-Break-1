import { actualizarReloj } from '../utils/actualizarReloj.js';

export const pintarReloj = () => {
    const now = actualizarReloj();
    const relojSelect = document.querySelector('#reloj');
    const html = `
            <div class="fondoPaneles">
                <div class="hora" id="hora">${now.hora}</div>
                <div class="fecha" id="fecha">${now.fecha}</div>
                <div class="mensaje" id="mensaje">${now.mensaje}</div>
            </div>`;
    if (relojSelect) {
        relojSelect.innerHTML = html;
    }
};
