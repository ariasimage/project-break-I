const images = [
  './assets/img/bg-01.webp',
  './assets/img/bg-02.webp',
  './assets/img/bg-03.webp',
  './assets/img/bg-04.webp',
  './assets/img/bg-05.webp',
  './assets/img/bg-06.webp',
  './assets/img/bg-07.webp',
  './assets/img/bg-08.webp',
  './assets/img/bg-09.webp',
  './assets/img/bg-10.webp',
];

images.forEach((src) => {
  const img = new Image();
  img.src = src;
});

let currentIndex = -1;

const getRandomIndex = () => {
  const index = Math.floor(Math.random() * images.length);

  if (index === currentIndex) {
    return getRandomIndex();
  }

  return index;
};

const changeBackground = () => {
  currentIndex = getRandomIndex();
  document.body.style.backgroundImage = `url('${images[currentIndex]}')`;
};

changeBackground();
setInterval(changeBackground, 15000);
