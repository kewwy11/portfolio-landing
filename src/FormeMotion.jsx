import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import useFormeMotion, { iconTimeline, figmaEase } from './useFormeMotion.js';
import useRevealOnScroll from './useRevealOnScroll.js';

const asset = name => import.meta.env.BASE_URL + 'assets/forme/' + name;

export function FormeIconBoard({ children }) {
  const ref = useRef(null);
  useFormeMotion(ref, iconTimeline);
  return <div ref={ref} className="forme-icon-board">{children}</div>;
}

export function FormeOverviewHeading() {
  const { ref, revealed, reducedMotion } = useRevealOnScroll({ threshold: .15, rootMargin: '0px 0px -20% 0px' });
  return <h2 ref={ref} id="forme-overview-title" className={'forme-heading-mask' + (revealed ? ' is-revealed' : '') + (reducedMotion ? ' motion-disabled' : '')}>
    <img src={asset('overview-title.png')} alt="Project Overview" />
  </h2>;
}

export function FormeMotionButton({ className = '', children, ...props }) {
  const [pressed, setPressed] = useState(false);
  const [entering, setEntering] = useState(false);
  const buttonRef = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setEntering(true);
      clearTimeout(timer);
      timer = setTimeout(() => setEntering(false), 650);
    }, { threshold: .01 });
    observer.observe(buttonRef.current);
    return () => { observer.disconnect(); clearTimeout(timer); };
  }, []);
  return <button ref={buttonRef} type="button" {...props} onClick={() => setPressed(value => !value)} className={'forme-motion-button ' + className + (pressed ? ' is-pressed' : '') + (entering ? ' is-entering' : '')}>
    <img className="forme-button-circles" src={asset('ButtonMotion-imgGroup38.svg')} alt="" />
    <span className="forme-button-label">{children}</span>
  </button>;
}

export function overviewTilt(root) {
  return gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: .05 })
    .fromTo(root, { rotation: -10, transformOrigin: '50% 50%' }, { rotation: 0, duration: 1.5, ease: figmaEase });
}
