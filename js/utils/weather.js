import { obtenerUbicacion } from '../utils/ubicacion.js';

/**
 * Obtiene las condiciones actuales y el pronóstico horario de la ubicación del usuario.
 * @returns {Promise<{
 *   ciudad: string,
 *   pais: string,
 *   temp: number,
 *   icono: string,
 *   texto: string,
 *   viento: number,
 *   humedad: number,
 *   precipitaciones: number | undefined,
 *   forecast: Array<{ hora: string, temp: number, texto: string, icono: string }>
 * }>} Datos meteorológicos preparados para el panel.
 */
export async function getWeather() {
    const ubicacion = await obtenerUbicacion();
    const ciudad = ubicacion.ciudad;
    const apiKey = '18faa151d1d342af95e164125261512';
    const weatherUrl = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${ciudad}&aqi=no&lang=es`;

    try {
        const response = await fetch(weatherUrl);
        const weather = await response.json();
        const horas = weather.forecast.forecastday[0].hour.map((hour) => ({
            hora: hour.time.slice(-5),
            temp: hour.temp_c,
            texto: hour.condition.text,
            icono: hour.condition.icon,
        }));
        const valoresLimpios = {
            ciudad: weather.location.name,
            pais: weather.location.country,
            temp: weather.current.temp_c,
            icono: weather.current.condition.icon,
            texto: weather.current.condition.text,
            viento: weather.current.wind_kph,
            humedad: weather.current.humidity,
            precipitaciones: weather.current.chance_of_rain,
            forecast: horas,
        };
        return valoresLimpios;
    } catch (error) {
        throw error;
    }
}
