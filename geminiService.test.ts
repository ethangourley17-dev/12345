import { test } from 'node:test';
import assert from 'node:assert';
import { decode } from './geminiService.ts';

test('decode handles valid base64', () => {
  const input = btoa('hello');
  const result = decode(input);
  assert.strictEqual(result.length, 5);
  assert.strictEqual(String.fromCharCode(...result), 'hello');
});

test('decode handles empty string', () => {
  const result = decode('');
  assert.strictEqual(result.length, 0);
});

test('decode handles invalid base64', () => {
  const result = decode('invalid base64!');
  assert.strictEqual(result.length, 0);
});
