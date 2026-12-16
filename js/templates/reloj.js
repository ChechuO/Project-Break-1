import { actualizarReloj } from '../utils/actualizarReloj.js';

export const pintarReloj = () => {
    const relojSelect = document.querySelector('#reloj');
    if (!relojSelect) return;
    const now = actualizarReloj();

    const html = `
            <div class="fondoPaneles">
                <h2>Reloj</h2>
                <div class="hora" id="hora">${now.hora}</div>
                <div class="fecha" id="fecha">${now.fecha}</div>
                <div class="mensaje" id="mensaje">${now.mensaje}</div>
            </div>`;

    relojSelect.innerHTML = html;
};
