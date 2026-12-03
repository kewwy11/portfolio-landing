import React, { useEffect, useRef, useState } from 'react';
export default function WebsiteClasses() {
  const [active, setActive] = useState(null);
  const root = useRef(null);
  const previewTimer = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setActive(0);
      clearTimeout(previewTimer.current);
      previewTimer.current = setTimeout(() => setActive(null), 1200);
    }, { threshold: .01 });
    observer.observe(root.current);
    return () => { observer.disconnect(); clearTimeout(previewTimer.current); };
  }, []);
  const preview = index => { clearTimeout(previewTimer.current); setActive(index); };
  return (
    <div ref={root} className="fa314" data-node-id="356:5767">
      <p className="fa315" data-node-id="356:5768">
        Find your kind of strong.
      </p>
      <div onPointerLeave={e => { if(e.pointerType !== "touch") setActive(null); }} className="fa316" data-node-id="356:5769" data-name="Interactive class previews">
        <div className="fa317" data-node-id="I356:5769;304:93" data-name="Class rows">
          <div className={"fa318" + (active === 0 ? ' forme-class-active' : '')} data-node-id="I356:5769;304:94">
            <p className="fa319" data-node-id="I356:5769;304:95">
              01
            </p>
            <p className="fa320" data-node-id="I356:5769;304:96">
              Reformer Sculpt
            </p>
            <p className="fa321" data-node-id="I356:5769;304:97">
              Tones the body using a spring-based machine.
            </p>
          </div>
          <div className={"fa322" + (active === 1 ? ' forme-class-active' : '')} data-node-id="I356:5769;304:98">
            <p className="fa319" data-node-id="I356:5769;304:99">
              02
            </p>
            <p className="fa320" data-node-id="I356:5769;304:100">
              Mat Pilates
            </p>
            <p className="fa321" data-node-id="I356:5769;304:101">
              Improves posture, and builds stability through controlled floor exercises.
            </p>
          </div>
          <div className={"fa322" + (active === 2 ? ' forme-class-active' : '')} data-node-id="I356:5769;304:102">
            <p className="fa319" data-node-id="I356:5769;304:103">
              03
            </p>
            <p className="fa320" data-node-id="I356:5769;304:104">{`stretch & Align`}</p>
            <p className="fa321" data-node-id="I356:5769;304:105">
              Improves flexibility, releases muscle tension, and encourages better posture.
            </p>
          </div>
          <div className={"fa322" + (active === 3 ? ' forme-class-active' : '')} data-node-id="I356:5769;304:106">
            <p className="fa319" data-node-id="I356:5769;304:107">
              04
            </p>
            <p className="fa320" data-node-id="I356:5769;304:108">
              power pilates
            </p>
            <p className="fa321" data-node-id="I356:5769;304:109">
              Challenging movements to build strength, stamina, and control.
            </p>
          </div>
        </div>
        {active !== null && <img className="forme-class-preview" style={{ top: [0, 22, 153, 174][active] * .6581079271 }} src={import.meta.env.BASE_URL + 'assets/forme/' + ['Class0-imgProperty1Rectangle139.png','Class1-imgProperty1Rectangle137.png','Class2-imgProperty1Rectangle136.png','website-background-imgFrame1466.png'][active]} alt={['Reformer Sculpt class','Mat Pilates class','Stretch and Align class','Power Pilates class'][active]} />}
        <button type="button" className="fa323 forme-class-hit" data-node-id="I356:5769;304:110" data-name="Reformer Sculpt hover area"  aria-label="Preview Reformer Sculpt" aria-pressed={active === 0} onPointerEnter={() => preview(0)} onFocus={() => preview(0)} onBlur={() => setActive(null)} onClick={() => preview(active === 0 ? null : 0)} />
        <button type="button" className="fa324 forme-class-hit" data-node-id="I356:5769;304:111" data-name="Mat Pilates hover area"  aria-label="Preview Mat Pilates" aria-pressed={active === 1} onPointerEnter={() => preview(1)} onFocus={() => preview(1)} onBlur={() => setActive(null)} onClick={() => preview(active === 1 ? null : 1)} />
        <button type="button" className="fa325 forme-class-hit" data-node-id="I356:5769;304:112" data-name="Stretch & Align hover area"  aria-label="Preview Stretch and Align" aria-pressed={active === 2} onPointerEnter={() => preview(2)} onFocus={() => preview(2)} onBlur={() => setActive(null)} onClick={() => preview(active === 2 ? null : 2)} />
        <button type="button" className="fa326 forme-class-hit" data-node-id="I356:5769;304:113" data-name="Power Pilates hover area"  aria-label="Preview Power Pilates" aria-pressed={active === 3} onPointerEnter={() => preview(3)} onFocus={() => preview(3)} onBlur={() => setActive(null)} onClick={() => preview(active === 3 ? null : 3)} />
      </div>
    </div>
  );
}
