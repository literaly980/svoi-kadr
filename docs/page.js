'use strict';
const $ = selector => document.querySelector(selector);
const trigger = $('.trigger');
const panel = $('#panel');
const hint = $('#hint');
const note = $('#note');
const choices = document.querySelectorAll('[data-mode]');
function show(open) {
  trigger.setAttribute('aria-expanded', String(open));
  panel.hidden = !open;
  hint.textContent = open ? 'Попробуй выбрать формат' : 'Нажми стрелку в углу плеера';
  if (!open) trigger.focus({preventScroll:true});
}
trigger.addEventListener('click', () => show(panel.hidden));
$('.close').addEventListener('click', () => show(false));
$('.widget').addEventListener('keydown', e => {
  if (e.key === 'Escape') show(false);
});
choices.forEach(button => button.addEventListener('click', () => {
  choices.forEach(other => other.setAttribute('aria-pressed',String(other === button)));
  if(button.dataset.mode==='MP3')note.textContent='MP3 сохранит только звук. Микрофон не нужен.';
  else videoHint();
  hint.textContent = 'Пример без записи';
}));
const quality = $('#quality');
function videoHint() {
  note.textContent = quality.value === '0' ? 'MP4 со звуком в лучшем доступном качестве.' : 'MP4 со звуком до ' + quality.value + 'p.';
}
quality.addEventListener('change', () => {
  choices.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.mode === 'MP4')));
  videoHint();
});
const copy = $('#copy-url');
const statusEl = $('#copied');
let reset;
copy.addEventListener('click', async () => {
  clearTimeout(reset);
  const label = copy.querySelector('code');
  try {
    await navigator.clipboard.writeText(label.textContent);
    copy.querySelector('use').setAttribute('href', '#tick');
    statusEl.textContent = 'Адрес скопирован';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(label);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    statusEl.textContent = 'Скопируй выделенный адрес вручную';
  }
  reset = setTimeout(() => {
    statusEl.textContent = '';
    copy.querySelector('use').setAttribute('href', '#copy');
  }, 4500);
});
