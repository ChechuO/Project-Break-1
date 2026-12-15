import { generarHeader } from './templates/header.js';
import { generarFooter } from './templates/footer.js';
import { pintarReloj } from './templates/reloj.js';

const headerSelect = document.querySelector('#header');
const footerSelect = document.querySelector('#footer');

headerSelect.innerHTML = generarHeader();
footerSelect.innerHTML = generarFooter();

pintarReloj();
setInterval(pintarReloj, 1000);
