/**
 * Obtiene y formatea la hora y la fecha actuales, y genera un mensaje según la hora.
 *
 * @returns {{ hora: string, fecha: string, mensaje: string }}
 */
export const actualizarReloj = () => {
    const now = new Date();
    const hour = now.getHours();
    const min = now.getMinutes();
    const sec = now.getSeconds();
    const day = now.getDate();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    const timeString = formatearReloj(hour, min, sec);
    const dateString = formatearFecha(day, month, year);
    const mesajeString = mensaje(hour);
    return {
        hora: timeString, // 00:00:00
        fecha: dateString, // 00/00/0000
        mensaje: mesajeString,
    };
};

const formatearReloj = (hour, min, sec) => {
    const fHour = hour < 10 ? '0' + hour : hour;
    const fMin = min < 10 ? '0' + min : min;
    const fSec = sec < 10 ? '0' + sec : sec;
    return `${fHour}:${fMin}:${fSec}`;
};

const formatearFecha = (day, month, year) => {
    const fDay = day < 10 ? '0' + day : day;
    const fMonth = month < 10 ? '0' + month : month;

    return `${fDay}/${fMonth}/${year}`;
};

const mensaje = (hour) => {
    if (hour >= 0 && hour <= 7) {
        return 'Es hora de descansar. Apaga y sigue mañana';
    } else if (hour > 7 && hour <= 12) {
        return 'Buenos días, desayuna fuerte y a darle al código';
    } else if (hour > 12 && hour <= 14) {
        return 'Echa un rato más pero no olvides comer';
    } else if (hour > 14 && hour <= 16) {
        return 'Espero que hayas comido';
    } else if (hour > 16 && hour <= 18) {
        return 'Buenas tardes, el último empujón';
    } else if (hour > 18 && hour <= 22) {
        return 'Esto ya son horas extras, piensa en parar pronto';
    } else {
        return 'Buenas noches, es hora de pensar en parar y descansar';
    }
};
