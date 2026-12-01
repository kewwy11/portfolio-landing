import React from 'react';
const imgHeroImage = import.meta.env.BASE_URL + "assets/forme/WebsiteHero-imgHeroImage.png";
const imgInsetPhoto = import.meta.env.BASE_URL + "assets/forme/WebsiteHero-imgInsetPhoto.png";
const imgGroup = import.meta.env.BASE_URL + "assets/forme/WebsiteHero-imgGroup.svg";
const imgFrame2 = import.meta.env.BASE_URL + "assets/forme/WebsiteHero-imgFrame2.svg";

export default function WebsiteHero() {
  return (
    <div className="fa228" data-node-id="356:5756" data-name="Desktop - 1">
      <div className="fa229" data-node-id="356:5757" data-name="Hero slideshow — image + copy">
        <div className="fa230" data-node-id="I356:5757;339:559" data-name="Hero image">
          <img alt="" className="fa31" src={imgHeroImage} />
          <div className="fa231" data-node-id="I356:5757;339:560" data-name="Group">
            <img alt="" className="fa24" src={imgGroup} />
          </div>
        </div>
        <div className="fa232" data-node-id="I356:5757;339:568" data-name="Inset image">
          <div className="fa233" data-node-id="I356:5757;339:569" data-name="Inset photo">
            <img alt="" className="fa31" src={imgInsetPhoto} />
          </div>
        </div>
        <div className="fa234" data-node-id="I356:5757;339:539">
          <div className="fa235" data-node-id="I356:5757;339:570" data-name="Hero copy">
            <div className="fa236" data-node-id="I356:5757;339:571">
              <p className="fa237" data-node-id="I356:5757;339:572">
                strong is the new sexy
              </p>
              <p className="fa238" data-node-id="I356:5757;339:573">{`Strength isn't just something you build. It's something you carry. In your posture, your presence, and the way you move through the world. At Forme, we make every movement count.`}</p>
            </div>
            <div className="fa239" data-node-id="I356:5757;339:574">
              <p className="fa240" data-node-id="I356:5757;339:575">
                Explore Forme
              </p>
            </div>
          </div>
          <div className="fa241" data-node-id="I356:5757;339:546">
            <div className="fa242">
              <img alt="" className="fa54" src={imgFrame2} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
