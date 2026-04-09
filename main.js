import './styles/style.scss'

const TOTAL_CARDS = 41;

const CARD_TITLE = 'What is Lorem Ipsum?';
const CARD_TEXT = `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`;

const cardsGrid = document.getElementById('cardsGrid');
const burgerBtn = document.querySelector('.burger');
const menuOverlay = document.querySelector('.menu-overlay');
const body = document.body;
const menuList = document.querySelector('.menu__list');

function generateCards() {
  if (!cardsGrid) return;
  cardsGrid.innerHTML = '';
  const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="64" height="64" color="#ffffff" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3Z" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="M21.5 17L16.348 11.3797C16.1263 11.1377 15.8131 11 15.485 11C15.1744 11 14.8766 11.1234 14.6571 11.3429L10 16L7.83928 13.8393C7.62204 13.622 7.32741 13.5 7.02019 13.5C6.68931 13.5 6.37423 13.6415 6.15441 13.8888L2.5 18" />
  </svg>`;
  for (let i = 0; i < TOTAL_CARDS; i++) {
    const card = document.createElement('article');
    card.className = 'card';

    const imageDiv = document.createElement('div');
    imageDiv.className = 'card__image';
    imageDiv.innerHTML = svgIcon;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'card__content';

    const title = document.createElement('h3');
    title.className = 'card__title';
    title.textContent = CARD_TITLE;

    const text = document.createElement('p');
    text.className = 'card__text';
    text.textContent = CARD_TEXT;

    contentDiv.appendChild(title);
    contentDiv.appendChild(text);
    card.appendChild(imageDiv);
    card.appendChild(contentDiv);

    cardsGrid.appendChild(card);
  }
}

function getColumnCount() {
  if (!cardsGrid) return 1;
  const computed = getComputedStyle(cardsGrid);
  const gridTemplateColumns = computed.gridTemplateColumns;
  if (!gridTemplateColumns || gridTemplateColumns === 'none') return 1;
  return gridTemplateColumns.split(' ').length;
}

function hideIncompleteRows() {
  if (!cardsGrid) return;
  const cards = Array.from(cardsGrid.children);
  const totalCards = cards.length;
  const columns = getColumnCount();

  cards.forEach(card => {
    card.style.display = '';
  });

  if (columns === 0) return;
  const fullRowsCount = Math.floor(totalCards / columns);
  const visibleCardsCount = fullRowsCount * columns;

  for (let i = visibleCardsCount; i < totalCards; i++) {
    cards[i].style.display = 'none';
  }
}

function toggleMenu(open) {
  const isDesktop = window.innerWidth >= 1024;
  if (isDesktop) return;

  const isOpen = body.classList.contains('menu-open');
  if (open === undefined) {
    if (isOpen) {
      body.classList.remove('menu-open');
      burgerBtn?.classList.remove('active');
      burgerBtn?.setAttribute('aria-expanded', 'false');
    } else {
      body.classList.add('menu-open');
      burgerBtn?.classList.add('active');
      burgerBtn?.setAttribute('aria-expanded', 'true');
    }
  } else {
    if (open && !isOpen) {
      body.classList.add('menu-open');
      burgerBtn?.classList.add('active');
      burgerBtn?.setAttribute('aria-expanded', 'true');
    } else if (!open && isOpen) {
      body.classList.remove('menu-open');
      burgerBtn?.classList.remove('active');
      burgerBtn?.setAttribute('aria-expanded', 'false');
    }
  }
}

function closeMenuOnOverlay() {
  menuOverlay?.addEventListener('click', () => toggleMenu(false));
}

function closeMenuOnEscape(e) {
  if (e.key === 'Escape' && body.classList.contains('menu-open')) {
    toggleMenu(false);
  }
}

let resizeTimer;
function handleResize() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const isDesktop = window.innerWidth >= 1024;
    if (isDesktop) {
      if (body.classList.contains('menu-open')) {
        body.classList.remove('menu-open');
        burgerBtn?.classList.remove('active');
        burgerBtn?.setAttribute('aria-expanded', 'false');
      }
    } else {}
    hideIncompleteRows();
  }, 150);
}

function init() {
  generateCards();
  hideIncompleteRows();

  window.addEventListener('resize', handleResize);
  burgerBtn?.addEventListener('click', () => toggleMenu());
  closeMenuOnOverlay();
  document.addEventListener('keydown', closeMenuOnEscape);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}