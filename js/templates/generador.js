import { generarContraseña } from '../utils/generarContraseña.js';

/**
 * Dibuja el panel del generador de contraseñas cuando existe en la página.
 */
export const pintarGenerador = () => {
    const generadorSelect = document.querySelector('#generador');
    if (!generadorSelect) return;

    const html = `
                    <div class="fondoPaneles">
                    <h2>Generador de contraseñas</h2>
                    <div class="inputGenerador">
                        <div class="campoCaracteres">
                            <label for="caracteres">Caracteres (12 - 50)</label>
                            <input type="number" id="caracteres" name="caracteres" min="12" max="50" step="1" value="12" />
                        </div>
                    </div>
                    <button class="botonGenerador" type="button" id="botonGenerarPassword">Generar</button>
                    <div class="outputGenerador">
                        <span id="passwordGenerada"></span>
                        <button class="botonCopiar" type="button" aria-label="Copiar" id="botonCopiarPassword">
                            <svg viewBox="0 0 24 24">
                                <rect x="8" y="8" width="12" height="13" rx="2" />
                                <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3" />
                            </svg>
                        </button>
                    </div>
                </div>
    `;
    generadorSelect.innerHTML = html;
};

/**
 * Valida la longitud indicada, genera una contraseña y la muestra en el panel.
 */
export const pintarPassword = () => {
    const divPass = document.querySelector('.outputGenerador');
    const spanPass = document.querySelector('#passwordGenerada');
    const inputCaracteres = document.querySelector('#caracteres');

    let valorInput = inputCaracteres.value.trim();
    let pass = '';

    if (typeof valorInput === 'string' && /^\d+$/.test(valorInput)) {
        Math.round(valorInput);
        if (valorInput >= 12 && valorInput <= 50) {
            pass = generarContraseña(valorInput);
        } else if (valorInput < 12) {
            valorInput = 12;
            inputCaracteres.value = 12;
            pass = generarContraseña(valorInput);
            alert('Valor minimo 12');
        } else {
            valorInput = 50;
            inputCaracteres.value = 50;
            pass = generarContraseña(valorInput);
            alert('Valor maximo 50');
        }
    } else {
        valorInput = 12;
        pass = generarContraseña(valorInput);
        alert('El valor no es valido se genera una contraseña de 12 caracteres');
    }
    spanPass.innerText = pass;
    divPass.style.display = 'flex';
};
