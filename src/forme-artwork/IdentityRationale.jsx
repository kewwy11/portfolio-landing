import React from 'react';
const asset = name => import.meta.env.BASE_URL + 'assets/forme/' + name;
export default function IdentityRationale() {
  return <div className="forme-rationale-art" data-node-id="446:2042">
    <div className="forme-rationale-label">Logo<br />Color<br />Layout<br />Typography<br />Photography</div>
    <div className="forme-rationale-copy">
      <p>The Forme logo was designed to reflect what pilates actually meant to the brand. Flow, in control movements, flexibility and femininity. I did want there to be any guesswork, I wanted people to understand or rather have an idea of the brand for the start.</p>
      <p>I chose Okine sans as the primary typography because it showed confidence, felt modern, and exuded dominance.</p>
      <p>The colour palette combines deep plum and periwinkle, with brighter shades of pink and cream, creating a balance between sophistication, girlhood, and boldness.</p>
      <p>For the layout, I went with the editorial style, brand images combined with large texts and or icons, which gave the brand and elegant look &amp; feel.</p>
      <p>Forme's photography takes an editorial, fashion-led approach, featuring confident, athletic women in both everyday moments and Pilates sessions. Cropped compositions, sculptural lighting, and moody settings celebrate feminine strength while capturing the lifestyle and community surrounding the brand.</p>
    </div>
    <img className="forme-rationale-graphic" src={asset('rationale-graphic.svg')} alt="" />
    <img className="forme-rationale-photo" src={asset('rationale-photo.png')} alt="Forme kettlebell editorial photography" />
  </div>;
}
