import { it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';

it('pre-caches the local chart library with the app shell', () => {
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  expect(sw).toContain("'./vendor/chart.umd.js'");
  expect(html).toContain('src="vendor/chart.umd.js"');
  expect(sw).not.toContain('cdn.jsdelivr.net');
  expect(existsSync(new URL('../vendor/chart.umd.js', import.meta.url))).toBe(true);
});
