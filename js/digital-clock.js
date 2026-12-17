const timeEl = document.getElementById('time');
const dateEl = document.getElementById('date');
const phraseEl = document.getElementById('phrase');

const addZero = (n) => (n < 10 ? '0' + n : n);

const getPhrase = (hours, minutes) => {
  const total = hours * 60 + minutes;

  if (total === 0 || total > 1320) {
    return 'Buenas noches, es hora de pensar en parar y descansar';
  }
  if (total <= 420) {
    return 'Es hora de descansar. Apaga y sigue mañana';
  }
  if (total <= 720) {
    return 'Buenos días, desayuna fuerte y a darle al código';
  }
  if (total <= 840) {
    return 'Echa un rato más pero no olvides comer';
  }
  if (total <= 960) {
    return 'Espero que hayas comido';
  }
  if (total <= 1080) {
    return 'Buenas tardes, el último empujón';
  }
  return 'Esto ya son horas extras, ... piensa en parar pronto';
};

const updateClock = () => {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  timeEl.textContent = `${addZero(hours)}:${addZero(minutes)}:${addZero(seconds)}`;
  dateEl.textContent = `${addZero(now.getDate())}/${addZero(now.getMonth() + 1)}/${now.getFullYear()}`;
  phraseEl.textContent = getPhrase(hours, minutes);
};

updateClock();
setInterval(updateClock, 1000);
