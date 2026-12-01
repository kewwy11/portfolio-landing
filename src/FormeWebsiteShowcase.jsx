import React from 'react';
import FormeArtwork from './FormeArtwork.jsx';
import WebsiteHero from './forme-artwork/WebsiteHero.jsx';
import WebsiteAbout from './forme-artwork/WebsiteAbout.jsx';
import WebsiteClasses from './forme-artwork/WebsiteClasses.jsx';
import WebsiteCommunity from './forme-artwork/WebsiteCommunity.jsx';
import WebsiteFooter from './forme-artwork/WebsiteFooter.jsx';

const asset = name => import.meta.env.BASE_URL + 'assets/forme/' + name;

export default function FormeWebsiteShowcase() {
  return <FormeArtwork width={1127} height={3084} label="Forme website: hero, about, classes, community, and footer">
    <div className="forme-website-backdrop">
      <img className="forme-website-gradient" src={asset('website-gradient.png')} alt="" loading="lazy" />
      <img className="forme-website-background" src={asset('website-background-imgFrame1466.png')} alt="" loading="lazy" />
    </div>
    <div className="forme-website-pages">
      <FormeArtwork width={947.675} height={598.878} label="Forme website hero"><WebsiteHero /></FormeArtwork>
      <FormeArtwork width={947.675} height={523.196} label="About Forme"><WebsiteAbout /></FormeArtwork>
      <div id="forme-showcase-classes"><FormeArtwork width={947.675} height={543.701} label="Forme Pilates classes"><WebsiteClasses /></FormeArtwork></div>
      <FormeArtwork width={947.675} height={690.621} label="The Forme community"><WebsiteCommunity /></FormeArtwork>
      <FormeArtwork width={947.675} height={598.878} label="Forme website footer"><WebsiteFooter /></FormeArtwork>
    </div>
  </FormeArtwork>;
}
