// Elementos del HTML que vamos a usar
const form = document.getElementById('password-form');
const lengthInput = document.getElementById('password-length');
const errorEl = document.getElementById('password-error');
const resultEl = document.getElementById('password-result');

// Grupos de caracteres permitidos
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+';
// Los cuatro grupos juntos, para rellenar con caracteres de cualquier tipo
const ALL_CHARACTERS = UPPERCASE + LOWERCASE + NUMBERS + SYMBOLS;

// Recibe un grupo de caracteres y devuelve uno de ellos al azar
const getRandomCharacter = (characters) => {
  // Posición al azar entre 0 y la última del texto
  const index = Math.floor(Math.random() * characters.length);
  return characters[index];
};

// Recibe la longitud y devuelve una contraseña con al menos uno de cada
const generatePassword = (length) => {
  const chars = [
    getRandomCharacter(UPPERCASE),
    getRandomCharacter(LOWERCASE),
    getRandomCharacter(NUMBERS),
    getRandomCharacter(SYMBOLS),
  ];
  // Rellena el resto de la contraseña con caracteres de cualquier tipo
  for (let i = chars.length; i < length; i++) {
    chars.push(getRandomCharacter(ALL_CHARACTERS));
  }

  // Une el array en un solo texto, sin separador y lo devuelve
  return chars.join('');
};

// Se ejecuta al enviar el formulario (botón o Enter): valida la longitud y muestra la contraseña o el error
form.addEventListener('submit', (event) => {
  event.preventDefault();

  // value siempre es texto: Number() lo convierte y devuelve NaN si no es un número
  const length = Number(lengthInput.value);

  // isInteger descarta a la vez el campo vacío, los textos (NaN) y los decimales
  if (!Number.isInteger(length) || length < 12 || length > 50) {
    errorEl.textContent = 'La longitud debe ser un número entre 12 y 50';
    // Se vacía el resultado para que no quede una contraseña anterior
    resultEl.textContent = '';
    // Termina aquí: no se genera ninguna contraseña
    return;
  }

  // Longitud válida: se borra el error y se muestra la contraseña
  errorEl.textContent = '';
  resultEl.textContent = generatePassword(length);
});
