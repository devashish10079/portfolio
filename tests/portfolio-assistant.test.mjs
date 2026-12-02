import { test } from 'node:test';
import assert from 'node:assert/strict';
import { answerQuestion } from '../src/lib/portfolio-assistant.ts';

test('project answers reference the relevant section', () => {
  assert.equal(answerQuestion('Tell me about TruckMate').section, 'projects');
  assert.match(answerQuestion('Tell me about TruckMate').text, /Supabase/);
});
test('service and hiring inquiries route correctly', () => {
  assert.equal(answerQuestion('What services do you offer?').section, 'services');
  assert.equal(answerQuestion('How can I hire you?').section, 'contact');
});
test('pricing is not invented', () => {
  assert.match(answerQuestion('What is your price?').text, /depends on scope/);
});
test('unknown questions have an explicit fallback', () => {
  assert.match(answerQuestion('What is the capital of France?').text, /rule-based/);
});
