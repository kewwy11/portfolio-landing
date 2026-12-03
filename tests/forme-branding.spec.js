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

for (const width of [1440, 390]) {
  test('overview transparency and continuous website panels at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/projects/forme');
    const icon = page.locator('svg.forme-dumbbells');
    await expect(icon).toBeVisible();
    await expect(icon.locator('image')).toHaveCount(28);
    await expect(page.locator('img[src*="overview-dumbbells.png"]')).toHaveCount(0);
    expect(await icon.evaluate(e => getComputedStyle(e).backgroundColor)).toBe('rgba(0, 0, 0, 0)');
    const geometry = await page.locator('#forme-digital').evaluate(root => {
      const top = root.querySelector('.forme-website-top').getBoundingClientRect();
      const bottom = root.querySelector('.forme-website-bottom').getBoundingClientRect();
      const gaps = [...root.querySelectorAll('.forme-website-layout')].flatMap(layout => {
        const panels = [...layout.children].map(e => e.getBoundingClientRect());
        return panels.slice(1).map((p, i) => p.top - panels[i].bottom);
      });
      return { join: bottom.top - top.bottom, gaps, overflow: document.documentElement.scrollWidth > innerWidth };
    });
    expect(Math.abs(geometry.join)).toBeLessThan(.05);
    for (const gap of geometry.gaps) expect(Math.abs(gap)).toBeLessThan(.05);
    expect(geometry.overflow).toBe(false);
    const order = await page.locator('.forme-content > section').evaluateAll(sections => sections.slice(-7).map(s => s.dataset.nodeId));
    expect(order).toEqual(['379:1497', '272:459', '379:1498', '277:2484', '405:3469', '405:3479', '415:5162']);
  });
}
