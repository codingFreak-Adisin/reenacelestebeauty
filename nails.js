const lightbox = document.querySelector('.lightbox');
const cards = [...document.querySelectorAll('.nail-card button')];
const image = lightbox.querySelector('img');
const [number, title, detail] = lightbox.querySelectorAll('figcaption > *');
let current = 0;

const show = (index) => {
  current = (index + cards.length) % cards.length;
  const source = cards[current].querySelector('img');
  const [name, description] = source.alt.split(': ');
  image.src = source.src;
  image.alt = source.alt;
  number.textContent = `SET ${String(current + 1).padStart(2, '0')} OF ${cards.length}`;
  title.textContent = name;
  detail.textContent = description;
};

cards.forEach((card, index) => card.addEventListener('click', () => {
  show(index);
  lightbox.showModal();
}));

lightbox.querySelector('.prev').addEventListener('click', () => show(current - 1));
lightbox.querySelector('.next').addEventListener('click', () => show(current + 1));
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
// Clicking the dimmed backdrop (the dialog itself, outside its contents) closes it.
lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') show(current - 1);
  if (event.key === 'ArrowRight') show(current + 1);
});
lightbox.addEventListener('close', () => cards[current].focus());
