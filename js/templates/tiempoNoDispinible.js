export const TiempoNoDisponible = () => {
    const tiempoSelect = document.querySelector('#tiempo');
    if (!tiempoSelect) return;
    const html = `
                <div class="fondoPaneles">
                    <div class="errorTiempo">
                        <span class="iconoError">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
                                <circle cx="50" cy="50" r="39" fill="none" stroke="#E53935" stroke-width="8" />
                                <line
                                    x1="22.4"
                                    y1="22.4"
                                    x2="77.6"
                                    y2="77.6"
                                    stroke="#E53935"
                                    stroke-width="8"
                                    stroke-linecap="round" />
                            </svg> </span
                        >Clima no disponible
                    </div>
                </div>
    `;
    tiempoSelect.innerHTML = html;
};
