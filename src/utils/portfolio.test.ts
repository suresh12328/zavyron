import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assessPassphraseEducation,
  buildMailtoUrl,
  filterArticles,
  filterProjects,
  getRouteMeta,
  normalizeRoutePath,
  simulateAiPipeline,
  validateContactForm,
} from './portfolio';
import { PROJECTS } from '../data/projects';
import { ARTICLES } from '../data/articles';

test('validateContactForm rejects empty or invalid inputs and accepts valid submissions', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Alex Morgan',
    email: 'alex@example.org',
    subject: 'Web Architecture Collaboration',
    message: 'Hello ZAVYRON team, I would like to discuss a cloud web application project.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoUrl produces properly encoded mailto URI', () => {
  const url = buildMailtoUrl('contact@zavyron.tech', {
    name: 'Sam Lee',
    email: 'sam@example.com',
    subject: 'AI & Security',
    message: 'Interested in defensive security learning modules.',
  });
  assert.ok(url.startsWith('mailto:contact@zavyron.tech?subject='));
  assert.ok(url.includes('AI%20%26%20Security'));
  assert.ok(url.includes('Sam%20Lee'));
});

test('filterProjects filters by All and specific categories accurately', () => {
  const all = filterProjects(PROJECTS, 'All');
  assert.equal(all.length, PROJECTS.length);

  const cyber = filterProjects(PROJECTS, 'Cyber Security');
  assert.ok(cyber.length >= 1);
  assert.ok(cyber.every((p) => p.category === 'Cyber Security'));

  const web = filterProjects(PROJECTS, 'Web Development');
  assert.ok(web.length >= 1);
  assert.ok(web.every((p) => p.category === 'Web Development'));
});

test('filterArticles filters by category and search query', () => {
  const all = filterArticles(ARTICLES, 'All');
  assert.equal(all.length, ARTICLES.length);

  const aiOnly = filterArticles(ARTICLES, 'Artificial Intelligence');
  assert.ok(aiOnly.length >= 1);
  assert.ok(aiOnly.every((a) => a.category === 'Artificial Intelligence'));

  const searched = filterArticles(ARTICLES, 'All', 'OWASP');
  assert.ok(searched.length >= 1);
  assert.ok(searched.some((a) => a.id === 'defensive-security-by-design'));
});

test('normalizeRoutePath and getRouteMeta resolve known routes and fallback cleanly', () => {
  assert.equal(normalizeRoutePath('/projects/'), '/projects');
  assert.equal(normalizeRoutePath('/unknown-route'), '/');
  const meta = getRouteMeta('/insights');
  assert.ok(meta.title.includes('Insights'));
  assert.ok(meta.description.length > 30);
});

test('assessPassphraseEducation scales entropy and strength responsibly', () => {
  const empty = assessPassphraseEducation('');
  assert.equal(empty.entropyBits, 0);
  assert.equal(empty.strengthLabel, 'Weak');

  const weak = assessPassphraseEducation('abc');
  assert.equal(weak.strengthLabel, 'Weak');

  const strong = assessPassphraseEducation('Zavyron-Secure#2026!');
  assert.equal(strong.strengthLabel, 'Very Strong');
  assert.ok(strong.entropyBits >= 80);
});

test('simulateAiPipeline enforces deterministic sanitization and intent classification', () => {
  const empty = simulateAiPipeline('   ');
  assert.equal(empty.guardrailStatus, 'Blocked Empty');

  const sec = simulateAiPipeline('Review OWASP defensive headers for web apps');
  assert.equal(sec.guardrailStatus, 'Pass');
  assert.equal(sec.detectedIntent, 'defensive_security_guidance');

  const longInput = 'x'.repeat(250);
  const trimmed = simulateAiPipeline(longInput);
  assert.equal(trimmed.guardrailStatus, 'Trimmed');
  assert.equal(trimmed.sanitizedPrompt.length, 160);
});
