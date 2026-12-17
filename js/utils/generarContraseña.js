/**
 * Genera una contraseña con al menos un carácter de cada grupo y mezcla el resultado.
 * @param {number|string} nCaracteres Longitud solicitada para la contraseña.
 * @returns {string} Contraseña generada.
 */
export const generarContraseña = (nCaracteres) => {
    const mayus = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const minus = 'abcdefghijklmnopqrstuvwxyz';
    const num = '0123456789';
    const simb = '!@#$%^&*()-_=+';
    const disponibles = mayus + minus + num + simb;

    let pass = '';

    pass += addCharacter(mayus);
    pass += addCharacter(minus);
    pass += addCharacter(num);
    pass += addCharacter(simb);

    for (let i = pass.length; i < nCaracteres; i++) {
        pass += disponibles.charAt(rIndex(disponibles));
    }

    return mezclar(pass);

    /**
     * Obtiene un índice aleatorio válido para una cadena o un array.
     * @param {string|string[]} str Colección de la que se elegirá el índice.
     * @returns {number} Índice aleatorio.
     */
    function rIndex(str) {
        return Math.floor(Math.random() * str.length);
    }

    /**
     * Elige un carácter aleatorio de un grupo.
     * @param {string} str Grupo de caracteres.
     * @returns {string} Carácter elegido.
     */
    function addCharacter(str) {
        return str.charAt(rIndex(str));
    }

    /**
     * Reordena los caracteres de la contraseña.
     * @param {string} str Cadena de caracteres que se mezclará.
     * @returns {string} Cadena con los caracteres en orden aleatorio.
     */
    function mezclar(str) {
        const caracteres = [...str];
        let res = '';
        while (caracteres.length > 0) {
            res += caracteres.splice(rIndex(caracteres), 1)[0];
        }
        return res;
    }
};
