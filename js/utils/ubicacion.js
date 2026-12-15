function obtenerUbicacionGPS() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Tu navegador no soporta geolocalización'));
            return;
        }

        const options = {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0,
        };

        navigator.geolocation.getCurrentPosition(
            (position) => {
                resolve(position);
            },
            (error) => {
                let mensaje = 'Error al obtener la ubicación';

                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        mensaje = 'Permiso de ubicación denegado';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        mensaje = 'Información de ubicación no disponible';
                        break;
                    case error.TIMEOUT:
                        mensaje = 'Tiempo de espera agotado';
                        break;
                }
                reject(new Error(mensaje));
            },
            options
        );
    });
}

async function obtenerNombreUbicacion(lat, lon) {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`;

    try {
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'Weather-App-Exercise',
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        const { address, display_name } = data;

        return {
            ciudad: address.city || address.town || address.village || address.municipality || 'Ubicación desconocida',
            barrio: address.suburb || address.neighbourhood || address.quarter || '',
            pais: address.country || '',
            nombreCompleto: display_name,
        };
    } catch (error) {
        console.warn('No se pudo obtener el nombre de la ubicación:', error);
        return {
            ciudad: 'Ubicación no disponible',
            barrio: '',
            pais: '',
        };
    }
}

export async function obtenerUbicacion() {
    const position = await obtenerUbicacionGPS();
    const { latitude, longitude } = position.coords;
    return obtenerNombreUbicacion(latitude, longitude);
}
