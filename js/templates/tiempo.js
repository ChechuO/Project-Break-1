import { getWeather } from '../utils/weather.js';

/**
 * Obtiene los datos meteorológicos y los dibuja en el panel si existe.
 */
export async function pintarTiempo() {
    const tiempoSelect = document.querySelector('#tiempo');
    if (!tiempoSelect) return;

    const tiempo = await getWeather();

    const htmlForecast = tiempo.forecast
        .map(
            (hora) => `
            <div class="forecastElement">
                <div class="forecastHora">${hora.hora}</div>
                <img src="${hora.icono}" alt="${hora.texto}" />
                <div class="forecastTemp">${hora.temp}ºc</div>
            </div>
        `
        )
        .join('');

    const html = `
                    <div class="fondoPaneles">
                    <h2>Clima</h2>
                    <div class="ciudad">${tiempo.ciudad} / ${tiempo.pais}</div>
                    <div class="tiempoActual">
                        <div class="divIcono">
                            <div>
                                <img src="${tiempo.icono}" alt="${tiempo.texto}" />
                                <div class="tempActual">${tiempo.temp}ºc</div>
                            </div>
                            <div class="textoTemperatura">${tiempo.texto}</div>
                        </div>
                        <div class="condiciones">
                            <p>Precipitaciones ${tiempo.precipitaciones} %</p>
                            <p>Humedad ${tiempo.humedad} %</p>
                            <p>Viento ${tiempo.viento} Km/h</p>
                        </div>
                    </div>
                    <div class="forecast">
                    ${htmlForecast}
                    </div>
                </div>
    `;
    tiempoSelect.innerHTML = html;
}
