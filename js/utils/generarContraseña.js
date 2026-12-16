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

    function rIndex(str) {
        return Math.floor(Math.random() * str.length);
    }
    function addCharacter(str) {
        return str.charAt(rIndex(str));
    }
    function mezclar(str) {
        const caracteres = [...str];
        let res = '';
        while (caracteres.length > 0) {
            res += caracteres.splice(rIndex(caracteres), 1)[0];
        }
        return res;
    }
};
