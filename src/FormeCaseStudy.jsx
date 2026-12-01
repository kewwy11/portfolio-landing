import React, { useEffect, useState } from 'react';
import Media from './Media.jsx';
import './lumis-brand-case-study.css';
import './forme-fonts.css';
import './forme-case-study.css';

const base = import.meta.env.BASE_URL;
const asset = name => base + 'assets/forme/' + name;
const sections = [['Hero', 'forme-hero'], ['Project Overview', 'forme-overview'], ['The Identity', 'forme-identity'], ['Social Media', 'forme-social'], ['Digital Experience', 'forme-digital'], ['Visuals and Mockups', 'forme-visuals']];
const details = [['Role', 'Brand Designer\nVisual Designer\nBrand Strategist'], ['Timeline', '2 weeks'], ['Team', 'Solo Project'], ['Industry', 'Fitness/Wellness'], ['Skills', 'Strategy\nVisual Identity\nBrand Identity\nAI visual generation']];

function Film({ name, label, width, height }) {
  return <div className="forme-film" style={{ aspectRatio: width + '/' + height }}>
    <Media video={'videos/forme-' + name + '.mp4'} image={'videos/forme-' + name + '-poster.webp'} alt={label} width={width} height={height} />
  </div>;
}

function Palette({ blue = false }) {
  return <div className={'forme-palette-column' + (blue ? ' forme-palette-blue' : '')}>
    <div className="forme-swatch">
      <div><p>Color name<br />Plum burgundy</p><p>Hex<br />#5F0032</p></div>
      <div><p>RGB<br />95, 0, 50</p><p>CMYK<br />95, 0, 50</p></div>
    </div>
    <img src={asset(blue ? 'palette-imgFrame749.png' : 'palette-imgFrame748.png')} alt={blue ? 'Blue Pilates ankle weights' : 'Burgundy Forme activewear'} loading="lazy" />
  </div>;
}

export default function FormeCaseStudy() {
  const [active, setActive] = useState('forme-hero');
  useEffect(() => {
    const update = () => {
      const line = Math.min(innerHeight * .35, 240);
      let current = 'forme-hero';
      for (const [, id] of sections) if (document.getElementById(id)?.getBoundingClientRect().top <= line) current = id;
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) current = 'forme-visuals';
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return <div className="lumis-brand-case-study forme-case-study">
    <a className="skip-link" href="#forme-hero">Skip to case study</a>
    <aside className="lumis-brand-sidebar forme-sidebar">
      <a className="lumis-brand-back" href={base + 'projects?category=branding'}><img src={asset('hero-imgArrowSmallRight1.svg')} alt="" />Back</a>
      <nav aria-label="Forme case study sections">{sections.map(([label, id]) =>
        <a key={id} href={'#' + id} className={active === id ? 'is-active' : undefined} aria-current={active === id ? 'location' : undefined}>{label}</a>
      )}</nav>
    </aside>
    <main className="lumis-brand-content forme-content" aria-label="Forme brand identity case study">
      <section id="forme-hero" data-node-id="392:1529">
        <div className="forme-hero-art">
          <img className="forme-hero-photo" src={asset('hero-imgFormeElegantStudioStretchInBurgundyAndBlue1.png')} alt="Forme: women in burgundy and blue activewear in an elegant Pilates studio" fetchPriority="high" />
          <h1 className="sr-only">Forme</h1>
          <div className="forme-hero-top"><p>Pilates<br />Brand Identity</p><p>Grateful Erhis<br />Brand Designer</p><p>2026</p></div>
          <div className="forme-hero-bottom"><span>Brand Design</span><span>Strategy</span><span>Socials</span></div>
        </div>
        <dl className="lumis-brand-details forme-details">{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </section>
      <section id="forme-overview" className="forme-overview" data-node-id="270:303" aria-labelledby="forme-overview-title">
        <img className="forme-overview-left" src={asset('overview-imgRectangle121.png')} alt="Overhead Pilates stretch on a Forme mat" loading="lazy" />
        <div className="forme-overview-copy">
          <h2 id="forme-overview-title"><img src={asset('overview-title.png')} alt="Project Overview" /></h2>
          <div><p>FORME is a premium, lifestyle-driven Pilates brand for women who embrace strength, femininity, sensuality, and elegance.</p>
          <p>The project explores a different expression of femininity in the fitness industry, exploring something different from the soft, delicate Pilates aesthetic.</p>
          <p>The goal was to develop a distinctive brand identity that celebrates the art of movement and empowers women to feel strong, confident, and feminine.</p></div>
        </div>
        <img className="forme-dumbbells" src={asset('overview-dumbbells.png')} alt="" loading="lazy" />
        <p className="forme-credit">Design Princess<span>Visual Designer</span></p>
        <p className="forme-studio">Forme Studios<span>A Pilates Brand</span></p>
        <img className="forme-overview-right" src={asset('overview-imgRectangle122.png')} alt="Woman stretching on a Pilates reformer" loading="lazy" />
      </section>
      <section id="forme-identity" className="forme-pair" data-node-id="379:1493" aria-label="The Identity">
        <Film name="identity" label="Forme identity and logo animation" width={555.5} height={700} />
        <Film name="photography" label="Forme photography direction" width={555.5} height={700} />
      </section>
      <section id="forme-social" data-node-id="270:404" aria-label="Social Media">
        <Film name="cover" label="Forme brand visuals and social media" width={1127} height={700} />
      </section>
      <section id="forme-digital" className="forme-pair" data-node-id="379:1494" aria-label="Digital Experience and Typography">
        <Film name="typography" label="Forme Okine Sans typography animation" width={555.5} height={721} />
        <div className="forme-type">
          <div className="forme-type-top"><span>Okine Sans</span><span>Thin</span></div>
          <div className="forme-type-labels"><p>Uppercase<br />A–Z</p><p>Lowercase<br />a-z</p><p>Primary font<br />Body &amp; Headlines</p></div>
          <div className="forme-type-sample"><img src={asset('type-aa.png')} alt="Aa in Okine Sans" loading="lazy" /></div>
        </div>
      </section>
      <section id="forme-visuals" className="forme-pair" data-node-id="260:225" aria-label="Visuals and Mockups"><Palette /><Palette blue /></section>
    </main>
  </div>;
}
