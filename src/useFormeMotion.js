import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(CustomEase);
export const figmaEase = CustomEase.create('forme-figma', '.42,0,.58,1');
export const pullEase = CustomEase.create('forme-pull', '.68,0,.18,1');

// Preserve progress when a board leaves the viewport or the tab is hidden.
// matchMedia also restores the original artwork when reduced motion changes.
export default function useFormeMotion(ref, build) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const root = ref.current;
      const timeline = build(root).pause();
      let visible = false;
      const sync = () => timeline.paused(!visible || document.hidden);
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      }, { threshold: .05 });
      observer.observe(root);
      document.addEventListener('visibilitychange', sync);
      return () => {
        observer.disconnect();
        document.removeEventListener('visibilitychange', sync);
        timeline.kill();
      };
    }, ref);
    return () => media.revert();
  }, [ref, build]);
}

// Angles, 50 ms holds and durations read from the Figma prototype variants.
// CSS rotation uses the opposite sign to Figma's rotation property.
const iconMotion = {
  '311:249': [12, 1.25], '416:5645': [-12, 1.4], '311:268': [-12, 1.4], '311:334': [12, 1.3],
  '311:353': [-10, 1.5], '311:368': [10, 1.35],
  '331:274': [-12, 1.3], '331:472': [-12, 1.3], '331:541': [12, 1.3],
  '331:598': [-12, 1.3], '331:643': [12, 1.3], '331:778': [-12, 1.3], '331:1024': [12, 1.3],
};

export function iconTimeline(root) {
  const timeline = gsap.timeline();
  root.querySelectorAll('[data-name="Icon rotation"]').forEach(icon => {
    const id = icon.dataset.nodeId?.split(';').pop();
    const settings = iconMotion[id];
    if (!settings) return;
    const [rotation, duration] = settings;
    // Only the animated group gains a box; its static contents groups remain transparent.
    gsap.set(icon, { display: 'block', transformOrigin: '50% 50%' });
    const loop = gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: .05 })
      .to(icon, { rotation, duration, ease: figmaEase });
    timeline.add(loop, .05);
  });
  return timeline;
}

export function storyTimeline(root) {
  const cards = [...root.querySelector('[data-node-id="272:735"]').children];
  const count = cards.length / 2;
  const pitch = parseFloat(getComputedStyle(cards[0]).width) + 10;
  const beat = 3.1;
  const timeline = gsap.timeline({ repeat: -1 });
  for (let step = 0; step < count; step++) {
    cards.forEach((card, index) => {
      const rank = Math.max(0, index - step);
      const at = step * beat + .75 + rank * .14;
      const rest = -step * pitch;
      timeline.to(card, { x: rest + 7, duration: .18, ease: 'power2.inOut' }, at)
        .to(card, { x: rest - pitch - 5, duration: .58, ease: pullEase }, at + .18)
        .to(card, { x: rest - pitch, duration: .22, ease: 'power2.out' }, at + .76);
    });
  }
  // The second copy occupies the first copy's exact resting slots at the seam.
  timeline.to({}, { duration: .01 }, count * beat - .01);
  return timeline;
}
