import { createSlider } from './slider.js';

/**
 * Galeria zdjęć w karcie produktu: duże zdjęcie i miniatury pod nim.
 * Kliknięcie miniatury lub przesunięcie palcem po zdjęciu zmienia ujęcie.
 * Bez JavaScriptu widać pierwsze zdjęcie (ma klasę is-active w HTML).
 */
export function initProductGallery(root) {
  const slides = [...root.querySelectorAll('.gallery-slide')];
  const thumbs = [...root.querySelectorAll('.gallery-thumbs button')];
  if (slides.length < 2) return;

  const slider = createSlider({
    root: root.querySelector('.gallery-main') ?? root,
    count: slides.length,
    onChange(active) {
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === active));
      thumbs.forEach((thumb, i) => thumb.setAttribute('aria-current', String(i === active)));
    },
  });

  thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => slider.goTo(i)));
}
