import test from 'node:test';
import assert from 'node:assert/strict';
import { buildLocalPortfolioAnswer, OPEN_SOURCE_PRS, OPEN_SOURCE_SUMMARY } from '../src/data/portfolio.ts';

test('all 27 external merged PRs are represented', () => {
  assert.equal(OPEN_SOURCE_PRS.length, OPEN_SOURCE_SUMMARY.mergedPRs);
  const uniqueRepos = new Set(OPEN_SOURCE_PRS.map((pr) => pr.repo));
  assert.equal(uniqueRepos.size, OPEN_SOURCE_SUMMARY.externalProjects);
});

test('Pulse -> How can I contact you? returns contact info (regression)', () => {
  const first = buildLocalPortfolioAnswer('Tell me about Pulse', null);
  assert.equal(first.projectId, 'pulse');
  const second = buildLocalPortfolioAnswer('How can I contact you?', first.projectId);
  assert.match(second.answer, /devashish10079@gmail\.com/);
  assert.equal(second.sourceHref, '#contact');
});

test('Pulse -> What is your CGPA? returns education info', () => {
  const second = buildLocalPortfolioAnswer('What is your CGPA?', 'pulse');
  assert.match(second.answer, /8\.5\/10/);
  assert.match(second.answer, /Mirai School of Technology/);
  assert.equal(second.sourceHref, '#education');
});

test('ScanSift -> Are you available for internships? returns availability', () => {
  const second = buildLocalPortfolioAnswer('Are you available for internships?', 'scansift');
  assert.match(second.answer, /internships/i);
  assert.equal(second.sourceHref, '#contact');
});

test('Pulse -> What technologies does it use? returns Pulse stack', () => {
  const second = buildLocalPortfolioAnswer('What technologies does it use?', 'pulse');
  assert.match(second.answer, /Next\.js/);
  assert.match(second.answer, /ELK\.js/);
  assert.equal(second.projectId, 'pulse');
});

test('Expense Tracker -> Tell me about ScanSift switches context', () => {
  const second = buildLocalPortfolioAnswer('Tell me about ScanSift', 'expense-tracker');
  assert.match(second.answer, /ScanSift/);
  assert.match(second.answer, /OCR/i);
  assert.equal(second.projectId, 'scansift');
});

test('Pulse -> What open-source contributions have you made? returns OSS info', () => {
  const second = buildLocalPortfolioAnswer('What open-source contributions have you made?', 'pulse');
  assert.match(second.answer, /27 merged PRs/);
  assert.match(second.answer, /11 external projects/);
  assert.equal(second.sourceHref, '#open-source');
});
