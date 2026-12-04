const openBtn = document.querySelector('.modal-btn-open');
const closeBtn = document.querySelector('.modal-btn');
const backdrop = document.querySelector('.backdrop');

// Открытие модального окна
openBtn.addEventListener('click', () => {
  backdrop.classList.add('is-open');
});

// Закрытие модального окна
closeBtn.addEventListener('click', () => {
  backdrop.classList.remove('is-open');
});

// Закрытие клавишей Escape
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    backdrop.classList.remove('is-open');
  }
});
