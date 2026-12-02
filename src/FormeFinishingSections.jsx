import React from 'react';
import Media from './Media.jsx';
import FormeArtwork from './FormeArtwork.jsx';
import Stationery from './forme-artwork/Stationery.jsx';
import './forme-stationery.css';

const asset = name => import.meta.env.BASE_URL + 'assets/forme/' + name;
function Motion({ name, label, width = 555.5, height = 700 }) {
  return <div className="forme-film" style={{ aspectRatio: width + '/' + height }}>
    <Media video={'videos/forme-' + name + '.mp4'} image={'videos/forme-' + name + '-poster.webp'} alt={label} width={width} height={height} />
  </div>;
}
export default function FormeFinishingSections() {
  return <>
    <section id="forme-mockups" className="forme-pair" data-node-id="379:1497" aria-label="Forme motion and playful icons">
      <Motion name="body-motion" label="All form, no rules: Forme identity in motion" />
      <Motion name="playful-icons" label="Playful Forme icons over a Pilates class" />
    </section>
    <section id="forme-billboard" data-node-id="272:459" aria-label="Forme fitness campaign billboard">
      <FormeArtwork width={1127} height={732} label="Forme campaign displayed on a street billboard">
        <div className="forme-billboard-art"><img src={asset('billboard-imgFormeFitnessCampaignBillboard1.png')} alt="" loading="lazy" /></div>
      </FormeArtwork>
    </section>
    <section id="forme-stationery" className="forme-pair forme-stationery-pair" data-node-id="379:1498" aria-label="Forme business cards and equipment">
      <FormeArtwork width={554} height={700} label="Forme Studios business card designs"><Stationery /></FormeArtwork>
      <Motion name="equipment" label="Forme branded drinks and Pilates accessories" width={554} />
    </section>
    <section id="forme-street" data-node-id="277:2484" aria-label="Forme street campaign">
      <div className="forme-street-art"><img src={asset('street-imgFrame1415.png')} alt="New body. Same you. Forme campaign on a street billboard" loading="lazy" /></div>
    </section>
    <section id="forme-studios" data-node-id="405:3469" aria-label="Forme studio and community">
      <FormeArtwork width={1424} height={884} label="Forme studio lighting and an instructor guiding a Pilates class">
        <div className="forme-studios-art">
          <div><img src={asset('studios-imgEquipments.png')} alt="Illuminated Forme studio sign above Pilates mats" loading="lazy" /></div>
          <div><img src={asset('studios-imgEquipments1.png')} alt="Pilates instructor guiding a Forme member" loading="lazy" /></div>
        </div>
      </FormeArtwork>
    </section>
    <section id="forme-closing" data-node-id="405:3479" aria-label="Forme closing visual">
      <FormeArtwork width={1424} height={969} label="Women stretching in Forme activewear">
        <div className="forme-closing-art">
          <img src={asset('closing-imgFrame1486.png')} alt="Women in burgundy and periwinkle activewear practising Pilates" loading="lazy" />
          <img src={asset('closing-imgGroup2.svg')} alt="Forme symbol" loading="lazy" />
        </div>
      </FormeArtwork>
    </section>
  </>;
}
