import React, { useLayoutEffect, useRef, useState } from 'react';
import './forme-artwork.css';

// These are composed brand boards: keep their Figma geometry as the board scales.
export default function FormeArtwork({ width, height, children, label, className = '' }) {
 const ref = useRef(null);
 const [scale, setScale] = useState(1);
 useLayoutEffect(() => {
   const update = () => setScale(ref.current.getBoundingClientRect().width / width);
   update();
   const observer = new ResizeObserver(update);
   observer.observe(ref.current);
   return () => observer.disconnect();
 }, [width]);
 return <div ref={ref} className={'forme-artwork ' + className} style={{aspectRatio:width+'/'+height}} role="group" aria-label={label}>
   <div className="forme-artwork-stage" style={{width,height,transform:'scale('+scale+')'}}>{children}</div>
 </div>;
}
