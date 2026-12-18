// Elementos del HTML que vamos a usar
const timeEl = document.getElementById('time');
const dateEl = document.getElementById('date');
const phraseEl = document.getElementById('phrase');

// Recibe un número y, si tiene una sola cifra, le añade un 0 delante
const addZero = (n) => (n < 10 ? '0' + n : n);

// Recibe horas y minutos y devuelve la frase del tramo horario que corresponde
const getPhrase = (hours, minutes) => {
  // Se pasa todo a minutos desde medianoche para comparar los tramos con un solo número
  const total = hours * 60 + minutes;

  // Va primero porque es el único tramo que cruza la medianoche (22:01-00:00)
  if (total === 0 || total > 1320) {
    return 'Buenas noches, es hora de pensar en parar y descansar';
  }
  // 00:01-07:00
  if (total <= 420) {
    return 'Es hora de descansar. Apaga y sigue mañana';
  }
  // 07:01-12:00
  if (total <= 720) {
    return 'Buenos días, desayuna fuerte y a darle al código';
  }
  // 12:01-14:00
  if (total <= 840) {
    return 'Echa un rato más pero no olvides comer';
  }
  // 14:01-16:00
  if (total <= 960) {
    return 'Espero que hayas comido';
  }
  // 16:01-18:00
  if (total <= 1080) {
    return 'Buenas tardes, el último empujón';
  }
  // Lo único que queda: 18:01-22:00
  return 'Esto ya son horas extras, ... piensa en parar pronto';
};

// Obtiene la hora actual y pinta en la página la hora, la fecha y la frase
const updateClock = () => {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  // Hora en formato HH:MM:SS
  timeEl.textContent = `${addZero(hours)}:${addZero(minutes)}:${addZero(seconds)}`;
  // Fecha en formato DD/MM/AAAA. getMonth() devuelve 0-11, así que hay que sumarle 1
  dateEl.textContent = `${addZero(now.getDate())}/${addZero(now.getMonth() + 1)}/${now.getFullYear()}`;
  phraseEl.textContent = getPhrase(hours, minutes);
};

updateClock();
// Repite updateClock cada segundo para que la hora y la frase se mantengan actualizadas
setInterval(updateClock, 1000);
