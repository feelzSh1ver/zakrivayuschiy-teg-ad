/* этот скрипт использует такие имена классов:
✦ like-icon — для svg-иконки анимированного сердца
✦ card__like-button — для кнопки Like рядом с иконкой
✦ card__icon-button — для кнопки, оборачивающей иконку
✦ card__icon-button — для кнопки, оборачивающей иконку
✦ is-liked — для обозначения состояния лайкнутой иконки в виде сердца
✦ button__text — для обозначения текстового элемента внутри кнопки
Если эти классы поменять в HTML, скрипт перестанет работать. Будьте аккуратны.
*/

document.querySelectorAll('.card').forEach((card) => {
  const heart = card.querySelector('.like-icon');
  const heartButton = card.querySelector('.card__icon-button');
  const likeButton = card.querySelector('.card__like-button');
  const buttonText = likeButton.querySelector('.button__text');
  let textTimer;

  function toggleLike() {
    const active = heart.classList.toggle('is-liked');
    heartButton.setAttribute('aria-pressed', String(active));

    clearTimeout(textTimer);
    textTimer = setTimeout(() => {
      buttonText.textContent = active ? 'Unlike' : 'Like';
    }, 500);
  }

  heartButton.addEventListener('click', toggleLike);
  likeButton.addEventListener('click', toggleLike);
});
