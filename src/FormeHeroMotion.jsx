import React, { useRef } from 'react';
import gsap from 'gsap';
import useFormeMotion, { figmaEase } from './useFormeMotion.js';

const asset = name => import.meta.env.BASE_URL + 'assets/forme/' + name;
const slides = [
  { title: 'strong is the new sexy', copy: "Strength isn't just something you build. It's something you carry. In your posture, your presence, and the way you move through the world. At Forme, we make every movement count.", image: 'WebsiteHero-imgHeroImage.png', inset: 'WebsiteHero-imgInsetPhoto.png', width: 333 },
  { title: 'Made to move. Born to stand out', copy: 'For the women who move with intention and live unapologetically. From the studio to everywhere life takes you.', image: 'HeroMotion-imgHeroImage1.png', inset: 'HeroMotion-imgInsetPhoto1.png', width: 395 },
  { title: <>Mind<br />money<br />muscle!</>, copy: "There's power in precision, beauty in control, and confidence in knowing what your body can do.", image: 'HeroMotion-imgInsetPhoto1.png', inset: 'WebsiteHero-imgHeroImage.png', width: 356 },
];

function heroTimeline(root) {
  const frames = [...root.querySelectorAll('.forme-hero-slide')];
  const timeline = gsap.timeline({ repeat: -1 });
  frames.forEach((frame, index) => {
    const at = index * 3.8 + 3;
    timeline.to(frame, { opacity: 0, duration: .8, ease: figmaEase }, at)
      .to(frames[(index + 1) % frames.length], { opacity: 1, duration: .8, ease: figmaEase }, at);
  });
  return timeline;
}

export default function FormeHeroMotion() {
  const ref = useRef(null);
  useFormeMotion(ref, heroTimeline);
  return <div ref={ref} className="forme-hero-motion" aria-label="Forme website hero: Strong is the new sexy. Made to move. Mind, money, muscle.">
    <div className="forme-hero-design">
      {slides.map((slide, index) => <div className={'forme-hero-slide forme-hero-slide-' + index} key={slide.image} style={{ opacity: index ? 0 : 1 }} aria-hidden="true">
        <div className="forme-hero-main-photo"><img src={asset(slide.image)} alt="" /><img className="forme-hero-wordmark" src={asset(index ? 'HeroMotion-imgGroup.svg' : 'HeroMotion-imgGroup.svg')} alt="" /></div>
        <div className="forme-hero-inset"><img src={asset(slide.inset)} alt="" /></div>
        <div className="forme-hero-copy-area"><div className="forme-hero-copy" style={{ width: slide.width }}>
          <div><p className="forme-hero-headline">{slide.title}</p><p className="forme-hero-description">{slide.copy}</p></div>
          <div className="forme-hero-explore">Explore Forme</div>
        </div></div>
      </div>)}
      <img className="forme-hero-menu" src={asset('HeroMotion-imgFrame2.svg')} alt="" />
    </div>
  </div>;
}
