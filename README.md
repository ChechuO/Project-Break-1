# Project Break 1

Aplicación web sencilla hecha para el Bootcamp de The Bridge.
La aplicación esta hecha con HTML, CSS y JavaScript nativo. Reúne un reloj, información meteorológica, un generador de contraseñas y una lista de enlaces.

## Funcionalidades

- **Reloj:** muestra la hora, la fecha y un mensaje según la hora local del dispositivo.
- **Clima:** solicita permiso para usar la ubicación y muestra las condiciones actuales y el pronóstico por horas.
- **Generador de contraseñas:** crea contraseñas de entre 12 y 50 caracteres.
- **Enlaces:** permite guardar, copiar y borrar enlaces. Se conservan en `localStorage` del navegador.
- **Fondos:** cambia periódicamente entre imágenes incluidas en `assets/img`.

## URLs de las páginas

Cada página está dentro de su propia carpeta y se llama `index.html` (por ejemplo, `reloj/index.html` o `links/index.html`). Los servidores estáticos, como GitHub Pages, sirven ese archivo al visitar la carpeta; así las URLs quedan como `/reloj/` o `/links/`, sin mostrar `.html`.

## Ubicación y servicios externos

- El clima necesita conexión a internet y permiso de ubicación. Si se deniega el permiso o falla el servicio, se muestra un mensaje alternativo.
- La aplicación consulta Nominatim para convertir coordenadas en una localidad y WeatherAPI para obtener el pronóstico.
- La clave de WeatherAPI está referenciada desde el código del navegador para el correcto funcionamiento desde github pages
- También se cargan la fuente Roboto y algunos recursos gráficos desde servicios externos.

## Estructura del proyecto

```text
assets/img/     Imágenes de fondo
clima/          Página dedicada al clima
generador/      Página dedicada al generador de contraseñas
links/          Página dedicada a la lista de enlaces
reloj/          Página dedicada al reloj
css/            Estilos globales, variables y reset
js/main.js      Inicialización y eventos de la aplicación
js/templates/   Contenido y renderizado de los paneles
js/utils/       Lógica reutilizable: clima, ubicación, reloj y contraseñas
index.html      Dashboard con todos los paneles
```
