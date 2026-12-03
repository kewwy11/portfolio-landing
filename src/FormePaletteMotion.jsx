import React, { useEffect, useRef, useState } from 'react';

const base = import.meta.env.BASE_URL + 'assets/forme/';
const colors = [
  { name: 'Plum burgundy', hex: '#5F0032', rgb: '95, 0, 50', cmyk: '0, 100, 47, 63', bg: '#5f0032', ink: '#ffb3db', image: 'palette-imgFrame748.png' },
  { name: 'Periwinkle', hex: '#94ADFF', rgb: '148, 173, 255', cmyk: '42, 32, 0, 0', bg: '#94adff', ink: '#30212b', image: 'palette-imgFrame749.png' },
  { name: 'pale pink', hex: '#FFB3DB', rgb: '255, 179, 219', cmyk: '0, 30, 14, 0', bg: '#ffb3db', ink: '#30212b', image: 'palette-imgFrame751.png' },
  { name: 'Half Dutch White', hex: '#FFF7DE', rgb: '255, 247, 222', cmyk: '0, 3, 13, 0', bg: '#fff7de', ink: '#5f0032', image: 'palette-imgFrame752.png' },
  { name: 'shikon', hex: '#30212B', rgb: '48, 33, 43', cmyk: '0, 31, 10, 81', bg: '#30212b', ink: '#94adff', image: 'palette-imgFrame750.png' },
];
const pairs = [[0, 1], [2, 3], [0, 4], [1, 2], [3, 4]];

function Swatch({ color }) {
  return <div className="forme-palette-info" style={{ background: color.bg, color: color.ink }}>
    <div><p>Color name<br />{color.name}</p><p>Hex<br />{color.hex}</p></div>
    <div><p>RGB<br />{color.rgb}</p><p>CMYK<br />{color.cmyk}</p></div>
  </div>;
}
function Layer({ color, incoming, moving }) {
  const className = 'forme-palette-layer' + (incoming ? ' is-incoming' : '') + (moving ? ' is-moving' : '');
  return <>
    <div className="forme-palette-top-mask"><div className={className}><Swatch color={color} /></div></div>
    <div className="forme-palette-photo-mask"><div className={className}><img src={base + color.image} alt={color.name + ' Forme photography'} /></div></div>
  </>;
}
export default function FormePaletteMotion() {
  const root = useRef(null);
  const [visible, setVisible] = useState(false);
  const [pair, setPair] = useState(0);
  const [next, setNext] = useState(null);
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && !document.hidden), { threshold: .05 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || next !== null) return;
    const timer = setTimeout(() => setNext((pair + 1) % pairs.length), 2600);
    return () => clearTimeout(timer);
  }, [visible, pair, next]);
  useEffect(() => {
    if (next === null) return;
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => setMoving(true)));
    const finish = setTimeout(() => { setPair(next); setNext(null); setMoving(false); }, 1270);
    return () => { cancelAnimationFrame(frame); clearTimeout(finish); };
  }, [next]);
  return <div ref={root} className="forme-palette-motion" aria-label="Forme colour palette">
    {[0, 1].map(slot => <div className="forme-palette-card" key={slot}>
      <Layer color={colors[pairs[pair][slot]]} />
      {next !== null && <div className="forme-palette-overlay"><Layer color={colors[pairs[next][slot]]} incoming moving={moving} /></div>}
    </div>)}
  </div>;
}
