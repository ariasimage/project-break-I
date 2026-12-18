// Elementos del HTML que vamos a usar
const form = document.getElementById('links-form');
const nameInput = document.getElementById('link-name');
const urlInput = document.getElementById('link-url');
const errorEl = document.getElementById('links-error');
const listEl = document.getElementById('links-list');

// Array con los links para guardar en localStorage
const links = JSON.parse(localStorage.getItem('links')) || [];
const saveLinks = () => {
  localStorage.setItem('links', JSON.stringify(links));
};

// Vacía la lista y la vuelve a construir de cero
const renderLinks = () => {
  listEl.innerHTML = '';

  // Por cada link del array crea su <li> con el enlace y el botón de eliminar
  links.forEach((link, index) => {
    const item = document.createElement('li');
    item.classList.add('links__item');

    const anchor = document.createElement('a');
    anchor.classList.add('links__link');
    anchor.href = link.url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.textContent = link.name;

    const deleteButton = document.createElement('button');
    deleteButton.classList.add('links__delete');
    deleteButton.type = 'button';
    deleteButton.textContent = '×';

    deleteButton.addEventListener('click', () => {
      links.splice(index, 1); // Desde la posición index, quita 1 elemento
      saveLinks();
      renderLinks();
    });

    item.appendChild(anchor);
    item.appendChild(deleteButton);
    listEl.appendChild(item);
  });
};
