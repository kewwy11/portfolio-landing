import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

const base = import.meta.env.BASE_URL + 'assets/forme/';
const colors = [
  { name: 'Plum burgundy', hex: '#5F0032', rgb: '95, 0, 50', cmyk: '0, 100, 47, 63', bg: '#5f0032', ink: '#ffb3db', image: 'palette-imgFrame748.webp' },
  { name: 'Periwinkle', hex: '#94ADFF', rgb: '148, 173, 255', cmyk: '42, 32, 0, 0', bg: '#94adff', ink: '#30212b', image: 'palette-imgFrame749.webp' },
  { name: 'pale pink', hex: '#FFB3DB', rgb: '255, 179, 219', cmyk: '0, 30, 14, 0', bg: '#ffb3db', ink: '#30212b', image: 'palette-imgFrame751.webp' },
  { name: 'Half Dutch White', hex: '#FFF7DE', rgb: '255, 247, 222', cmyk: '0, 3, 13, 0', bg: '#fff7de', ink: '#5f0032', image: 'palette-imgFrame752.webp' },
  { name: 'shikon', hex: '#30212B', rgb: '48, 33, 43', cmyk: '0, 31, 10, 81', bg: '#30212b', ink: '#94adff', image: 'palette-imgFrame750.webp' },
];
const pairs = [[0, 1], [2, 3], [0, 4], [1, 2], [3, 4]];

function Swatch({ color }) {
  return <div className="forme-palette-info" style={{ background: color.bg, color: color.ink }}>
    <div><p>Color name<br />{color.name}</p><p>Hex<br />{color.hex}</p></div>
    <div><p>RGB<br />{color.rgb}</p><p>CMYK<br />{color.cmyk}</p></div>
  </div>;
}
function Layer({ color, incoming }) {
  const className = 'forme-palette-layer' + (incoming ? ' is-incoming' : '');
  return <>
    <div className="forme-palette-top-mask"><div className={className}><Swatch color={color} /></div></div>
    <div className="forme-palette-photo-mask"><div className={className}><img src={base + color.image} alt={color.name + ' Forme photography'} /></div></div>
  </>;
}
export default function FormePaletteMotion() {
  const root = useRef(null);
  const overlays = useRef([]);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [pair, setPair] = useState(0);
  const [next, setNext] = useState(null);
  useEffect(() => {
    let mounted = true;
    Promise.all(colors.map(color => {
      const image = new Image();
      image.src = base + color.image;
      return image.decode().catch(() => {});
    })).then(() => { if (mounted) setReady(true); });
    return () => { mounted = false; };
  }, []);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && !document.hidden), { threshold: .05 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || !ready || next !== null) return;
    const timer = setTimeout(() => setNext((pair + 1) % pairs.length), 2600);
    return () => clearTimeout(timer);
  }, [visible, ready, pair, next]);
  useLayoutEffect(() => {
    if (next === null) return;
    const layers = overlays.current.flatMap(overlay => [...overlay.querySelectorAll('.forme-palette-layer')]);
    const animations = layers.map(layer => layer.animate(
      [{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }],
      { duration: 1250, easing: 'cubic-bezier(.48,0,.52,1)', fill: 'forwards' }
    ));
    Promise.all(animations.map(animation => animation.finished)).then(() => {
      setPair(next);
      setNext(null);
    }).catch(() => {});
    return () => animations.forEach(animation => animation.cancel());
  }, [next]);
  return <div ref={root} className="forme-palette-motion" aria-label="Forme colour palette">
    {[0, 1].map(slot => <div className="forme-palette-card" key={slot}>
      <Layer color={colors[pairs[pair][slot]]} />
      {next !== null && <div ref={element => { overlays.current[slot] = element; }} className="forme-palette-overlay"><Layer color={colors[pairs[next][slot]]} incoming /></div>}
    </div>)}
  </div>;
}
