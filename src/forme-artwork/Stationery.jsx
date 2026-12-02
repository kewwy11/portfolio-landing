import React from 'react';
const imgFrame1411 = import.meta.env.BASE_URL + "assets/forme/Stationery-imgFrame1411.png";
const imgFormeCard1 = import.meta.env.BASE_URL + "assets/forme/Stationery-imgFormeCard1.png";
const imgVector = import.meta.env.BASE_URL + "assets/forme/Stationery-imgVector.svg";
const imgGroup2 = import.meta.env.BASE_URL + "assets/forme/Stationery-imgGroup2.svg";

export default function Stationery() {
  return (
    <div className="forme-stationery-0" data-node-id="272:2118">
      <img alt="" className="forme-stationery-1" src={imgFrame1411} />
      <div className="forme-stationery-2" data-node-id="272:1793">
        <div className="forme-stationery-3" data-node-id="272:1794" data-name="forme card 1">
          <img alt="" className="forme-stationery-4" src={imgFormeCard1} />
        </div>
        <div className="forme-stationery-5" data-node-id="272:1795">
          <div className="forme-stationery-6" data-node-id="272:1796">
            <div className="forme-stationery-7">
              <div className="forme-stationery-8" data-name="Vector">
                <img alt="" className="forme-stationery-9" src={imgVector} />
              </div>
            </div>
          </div>
          <div className="forme-stationery-10" data-node-id="272:1797">
            <p className="forme-stationery-11" data-node-id="272:1798">
              Forme Studios
            </p>
            <p className="forme-stationery-12" data-node-id="272:1799">{`Pilates & Wellness`}</p>
          </div>
          <div className="forme-stationery-13" data-node-id="272:1800">
            <div className="forme-stationery-14" data-node-id="272:1801">
              <p className="forme-stationery-15" data-node-id="272:1802">
                +234 701 526 9954
              </p>
              <p className="forme-stationery-16" data-node-id="272:1803">
                formestudios.com
              </p>
              <p className="forme-stationery-17" data-node-id="272:1804">
                formestudious@pilates.com
              </p>
            </div>
            <div className="forme-stationery-18" data-node-id="272:1805">
              <img alt="" className="forme-stationery-19" src={imgGroup2} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
