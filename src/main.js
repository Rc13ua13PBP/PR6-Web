import './style.css';
import viteLogo from './assets/vite.svg';
import { slugify } from './slugify.js';

const title = 'Мій перший сайт з CI';
const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

document.querySelector('#app').innerHTML = `
  <main class="card">
    <img src="${viteLogo}" class="logo" alt="Логотип Vite" width="64" height="64" />
    <h1>Практична 6: CI/CD (прев'ю PR зі зламаним тестом)</h1>
    <p class="muted">Бровинський Максим, 23ПР2</p>
    <dl>
      <dt>slugify('${title}')</dt>
      <dd><code id="slug">${slugify(title) || '(порожньо: кирилиця відкидається)'}</code></dd>
      <dt>slugify('Hello CI World')</dt>
      <dd><code>${slugify('Hello CI World')}</code></dd>
    </dl>
    <label for="input">Спробуйте самі:</label>
    <input id="input" value="GitHub Actions + Pages" autocomplete="off" />
    <p><code id="out"></code></p>
    <p class="api" id="api"></p>
  </main>
`;

const input = document.querySelector('#input');
const out = document.querySelector('#out');
const update = () => {
  out.textContent = slugify(input.value);
};
input.addEventListener('input', update);
update();

document.querySelector('#api').insertAdjacentText('beforeend', ` API: ${apiUrl}`);
