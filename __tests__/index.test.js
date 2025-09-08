import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import reverse from '../src/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Просто используем путь относительно текущего файла
const fixturesPath = path.join(__dirname, '..', '__fixtures__');

test('reverse with long text', () => {
  const inputText = fs.readFileSync(path.join(fixturesPath, 'input.txt'), 'utf-8').trim();
  const expectedResult = fs.readFileSync(path.join(fixturesPath, 'expected.txt'), 'utf-8').trim();
  
  const result = reverse(inputText);
  expect(result).toEqual(expectedResult);
});

// Остальные тесты без изменений
test('reverse with empty string', () => {
  expect(reverse('')).toEqual('');
});

test('reverse with single character', () => {
  expect(reverse('a')).toEqual('a');
});

test('reverse with palindrome', () => {
  expect(reverse('топот')).toEqual('топот');
});