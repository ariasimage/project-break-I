const form = document.getElementById('password-form');
const lengthInput = document.getElementById('password-length');
const errorEl = document.getElementById('password-error');
const resultEl = document.getElementById('password-result');
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+';
const ALL_CHARACTERS = UPPERCASE + LOWERCASE + NUMBERS + SYMBOLS;

const getRandomCharacter = (characters) => {
  const index = Math.floor(Math.random() * characters.length);
  return characters[index];
};

const shuffle = (chars) => {
  for (let i = chars.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = chars[i]; // guardo lo que hay en i
    chars[i] = chars[j]; // pongo en i lo que hay en j
    chars[j] = temp; // pongo en j lo que había en i (que estaba guardado)
  }
  return chars;
};

const generatePassword = (length) => {
  const chars = [
    getRandomCharacter(UPPERCASE),
    getRandomCharacter(LOWERCASE),
    getRandomCharacter(NUMBERS),
    getRandomCharacter(SYMBOLS),
  ];

  for (let i = chars.length; i < length; i++) {
    chars.push(getRandomCharacter(ALL_CHARACTERS));
  }

  return shuffle(chars).join('');
};

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const length = Number(lengthInput.value);

  if (!Number.isInteger(length) || length < 12 || length > 50) {
    errorEl.textContent = 'La longitud debe ser un número entre 12 y 50';
    resultEl.textContent = '';
    return;
  }

  errorEl.textContent = '';
  resultEl.textContent = generatePassword(length);
});
