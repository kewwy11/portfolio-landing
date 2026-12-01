import { test, expect } from '@playwright/test';
import { homeProjects } from '../src/home-projects.js';
import { projects } from '../src/projects.js';

test('branding galleries list newest first and preserve the home height sequence', () => {
  for (const items of [homeProjects, projects]) {
    expect(items.filter(p => p.category === 'Branding').map(p => p.id))
      .toEqual(['forme', 'lumis-brand', 'beacon-trust']);
  }
  expect(homeProjects.filter(p => p.category === 'Branding').map(p => p.height))
    .toEqual([421, 373, 373]);
});

test('Forme typography retains the Figma lettering, rules, and vertical position', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/projects/forme');
  await page.evaluate(() => document.fonts.ready);
  const result = await page.locator('[data-node-id="349:5219"]').evaluate(root => {
    const sample = root.querySelector('[data-node-id="349:5240"]');
    const box = sample.getBoundingClientRect();
    const outer = root.getBoundingClientRect();
    const rules = root.querySelector('[data-node-id="349:5238"]');
    const style = getComputedStyle(rules);
    return {
      top: (box.top - outer.top) / (outer.width / 555.5),
      height: box.height / (outer.width / 555.5),
      font: getComputedStyle(sample).fontFamily,
      leftBorder: style.borderLeftWidth,
      rightBorder: style.borderRightWidth,
    };
  });
  expect(result.font).toContain('Forme Okine');
  expect(result.top).toBeCloseTo(392.17, 0);
  expect(result.height).toBeCloseTo(269.17, 0);
  expect(result.leftBorder).toBe('0px');
  expect(result.rightBorder).toBe('0px');
});
