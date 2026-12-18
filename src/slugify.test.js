// Тести функції slugify (практична 6)
// src/slugify.test.js
import { describe, it, expect } from 'vitest';
import { slugify } from './slugify.js';

describe('slugify', () => {
  it('замінює пробіли дефісами та переводить у нижній регістр', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });
  it('прибирає зайві символи на краях', () => {
    expect(slugify('  --Hi!--  ')).toBe('hi');
  });
  it('повертає порожній рядок для порожнього вводу', () => {
    expect(slugify('')).toBe('УМИСНА ПОМИЛКА');
  });
  it('відкидає символи поза латиницею та цифрами (кирилиця, емодзі)', () => {
    expect(slugify('CI для Vite 2026 🚀')).toBe('ci-vite-2026');
  });
});
