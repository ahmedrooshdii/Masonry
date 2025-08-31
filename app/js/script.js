function initHTML() {
  const [body] = document.getElementsByTagName('body');

  const header = createElement('header', 'header');
  const main = createElement('main', 'main');
  const footer = createElement('footer', 'footer');

  body.appendChild(header);
  body.appendChild(main);
  body.appendChild(footer);
}

function createRandomImages(numberOfImages) {
  const [main] = document.getElementsByClassName('main');

  const masonry = createElement('section', 'masonry', 'wrapper');
  main.appendChild(masonry);

  for (let i = 0; i < numberOfImages; i++) {
    const figure = createElement('figure', 'figure');
    const img = createElement('img');

    let randomHeight = Math.ceil(Math.random() * 301) + 200;
    let randomWidth = 300; // static

    img.src = `https://picsum.photos/${randomWidth}/${randomHeight}.webp`;
    img.alt = `Random image ${i + 1}`;

    figure.appendChild(img);
    masonry.appendChild(figure);
  }
}

function createElement(elementTag, ...classes) {
  const newElement = document.createElement(elementTag);

  if (newElement.constructor === HTMLUnknownElement) {
    throw new Error(`Invalid or unknown HTML tag: "${elementTag}"`);
  }

  if (classes.length > 0) newElement.classList.add(...classes);
  return newElement;
}

document.addEventListener('DOMContentLoaded', function () {
  try {
    initHTML();
    createRandomImages(36);
  } catch (error) {
    console.error(error.message);
  }
});
