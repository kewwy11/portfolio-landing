import React from 'react';
import FormeArtwork from './FormeArtwork.jsx';
import WebsiteHero from './FormeHeroMotion.jsx';
import WebsiteAbout from './forme-artwork/WebsiteAboutNew.jsx';
import WebsiteClasses from './forme-artwork/WebsiteClasses.jsx';
import WebsiteCommunity from './forme-artwork/WebsiteCommunity.jsx';
import WebsiteFooter from './forme-artwork/WebsiteFooter.jsx';
import { FormeIconBoard } from './FormeMotion.jsx';

const asset = name => import.meta.env.BASE_URL + 'assets/forme/' + name;
const panels = [
  [WebsiteHero, 0, 598.8782958984375],
  [WebsiteAbout, 598.8782958984375, 523.19580078125],
  [WebsiteClasses, 1122.0740966796875, 543.7012329101562],
  [WebsiteCommunity, 1665.775390625, 690.6205444335938],
  [WebsiteFooter, 2356.39599609375, 598.8782958984375],
];

function WebsitePanels({ lower = false }) {
  return <div className="forme-website-layout" style={{ left: lower ? 90.0025 : 90, top: lower ? -1125 : 75 }}>
    {panels.map(([Panel, top, height], index) => <div key={index} className="forme-website-panel" data-panel={index} inert={lower ? index < 2 : index > 1} style={{ top, height }}>{index === 1 || index === 4 ? <FormeIconBoard><Panel /></FormeIconBoard> : <Panel />}</div>)}
  </div>;
}

export default function FormeWebsiteShowcase() {
  return <FormeArtwork width={1127} height={3084} label="Forme website: continuous hero, about, classes, community, and footer">
    <div className="forme-website-top" data-node-id="356:6279">
      <img className="forme-website-gradient" src={asset('website-gradient.png')} alt="" loading="lazy" />
      <WebsitePanels />
    </div>
    <div className="forme-website-bottom" data-node-id="356:6334">
      <img className="forme-website-background" src={asset('website-background-imgFrame1466.png')} alt="" loading="lazy" />
      <WebsitePanels lower />
    </div>
  </FormeArtwork>;
}
