import { test, expect } from '@playwright/test';

test('palette wipes both cards together and landing buttons animate on entry', async ({ page }) => {
  await page.goto('/projects/forme');
  await expect(page.locator('.forme-credit')).toContainText('Grateful Erhis');
  const palette = page.locator('#forme-palette');
  await palette.scrollIntoViewIfNeeded();
  await expect(palette.locator('.forme-palette-card')).toHaveCount(2);
  await expect(palette.locator('.forme-palette-card').first()).toContainText('Plum burgundy');
  await expect(palette.locator('.forme-palette-card').nth(1)).toContainText('Periwinkle');
  await expect.poll(() => palette.locator('.forme-palette-card').evaluateAll(cards => {
    const layers = cards.flatMap(card => [...card.querySelectorAll('.forme-palette-layer.is-incoming')]);
    const animations = layers.map(layer => layer.getAnimations()[0]);
    return layers.length === 4 && animations.every(animation => animation?.playState === 'running')
      && Math.max(...animations.map(animation => animation.currentTime)) - Math.min(...animations.map(animation => animation.currentTime)) < 20;
  }), { timeout: 20000, intervals: [50, 50, 100] }).toBe(true);
  await expect(palette.locator('.forme-palette-overlay')).toHaveCount(0, { timeout: 4000 });
  await expect(palette.locator('.forme-palette-card').first()).toContainText('pale pink');
  await expect(palette.locator('.forme-palette-card').nth(1)).toContainText('Half Dutch White');
  const rationale = page.locator('#forme-rationale');
  await rationale.scrollIntoViewIfNeeded();
  await expect(rationale.locator('[data-node-id="446:2042"]')).toBeVisible();
  const artwork = await rationale.locator('.forme-rationale-photo, .forme-rationale-graphic').evaluateAll(images => images.every(image => image.complete && image.naturalWidth > 0));
  expect(artwork).toBe(true);
  const send = page.locator('#forme-digital .forme-motion-button.fa394').last();
  await expect(page.locator('#forme-digital .fa383').first()).toContainText('Strong is the new sexy!!');
  await send.scrollIntoViewIfNeeded();
  await expect(send).toHaveClass(/is-entering/, { timeout: 2000 });
  await send.hover();
  await expect.poll(() => send.evaluate(element => getComputedStyle(element, '::before').left)).not.toBe('auto');
});

test('stories pull independently, keep their shape, and cross the loop boundary without a jump', async ({ page }) => {
  test.setTimeout(120000);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/projects/forme');
  const decline = page.getByRole('button', { name: 'Decline', exact: true });
  if (await decline.isVisible()) await decline.click();
  const section = page.locator('#forme-stories');
  await section.scrollIntoViewIfNeeded();
  const result = await section.evaluate(async root => {
    const window = root.querySelector('.forme-story-window');
    const cards = [...root.querySelectorAll('[data-story]')];
    const scale = window.getBoundingClientRect().width / window.offsetWidth;
    let previous, previousTime, previousFirst, minGap = Infinity, maxGap = 0, maxSeamShift = 0, wraps = 0, distorted = false, blank = false, held = 0;
    const start = performance.now();
    await new Promise(resolve => {
      function sample(now) {
        const bounds = window.getBoundingClientRect();
        const all = cards.map(card => {
          const r = card.getBoundingClientRect(), m = new DOMMatrixReadOnly(getComputedStyle(card).transform);
          if (Math.abs(m.a - 1) > .001 || Math.abs(m.d - 1) > .001 || m.b || m.c) distorted = true;
          return { id: card.dataset.story, left: r.left, right: r.right };
        });
        const visible = all.filter(r => r.right > bounds.left && r.left < bounds.right).sort((a,b) => a.left - b.left);
        if (!visible.length) blank = true;
        visible.slice(1).forEach((r,i) => { const gap = (r.left - visible[i].right) / scale; minGap = Math.min(minGap,gap); maxGap = Math.max(maxGap,gap); });
        if (previous) {
          const wrapping = all[0].left - previousFirst > 1000 * scale;
          if (wrapping) wraps++;
          let moved = false;
          for (const card of visible) {
            const before = previous.find(r => r.id === card.id);
            if (before) { const distance = Math.abs(card.left - before.left) / scale; if (wrapping) maxSeamShift = Math.max(maxSeamShift, distance); if (distance > .05) moved = true; }
          }
          if (!moved) held += now - previousTime;
        }
        previous = visible; previousTime = now; previousFirst = all[0].left;
        if (now - start < 16500) requestAnimationFrame(sample); else resolve();
      }
      requestAnimationFrame(sample);
    });
    return { minGap, maxGap, maxSeamShift, wraps, distorted, blank, held };
  });
  expect(result.distorted).toBe(false);
  expect(result.blank).toBe(false);
  expect(result.minGap).toBeGreaterThan(0);
  expect(result.maxGap).toBeGreaterThan(30);
  expect(result.maxGap).toBeLessThan(280);
  expect(result.wraps).toBeGreaterThan(0);
  expect(result.maxSeamShift).toBeLessThan(.5);
  expect(result.held).toBeGreaterThan(1000);
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(100);
  const positions = () => section.locator('[data-story]').evaluateAll(cards => cards.map(c => getComputedStyle(c).transform));
  const paused = await positions();
  await page.waitForTimeout(500);
  expect(await positions()).toEqual(paused);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(positions).toEqual(Array(10).fill('none'));
});

test('class previews work with keyboard focus and all website buttons expose the hover treatment', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/projects/forme');
  const classes = page.locator('.forme-website-bottom [data-panel="2"]');
  for (let i=0; i<4; i++) {
    const button = classes.locator('.forme-class-hit').nth(i);
    await button.focus();
    await expect(button).toHaveAttribute('aria-pressed','true');
    await expect(classes.locator('.forme-class-preview')).toBeVisible();
  }
  for (const selector of ['.forme-website-top [data-panel="1"]', '.forme-website-bottom [data-panel="3"]', '.forme-website-bottom [data-panel="4"]']) {
    const button = page.locator(selector + ' .forme-motion-button');
    await button.focus();
    await expect(button).toBeFocused();
    const left = await button.locator('img').evaluate(e=>getComputedStyle(e).left);
    await button.evaluate(e=>e.blur());
    expect(await button.locator('img').evaluate(e=>getComputedStyle(e).left)).not.toBe(left);
  }
});
