import React, { useRef } from 'react';
import useFormeMotion from './useFormeMotion.js';
import { overviewTilt } from './FormeMotion.jsx';
const asset = name => import.meta.env.BASE_URL + 'assets/forme/overview-' + name + '.svg';
// Keep the original transparent vector layers; there is no rectangular backing.
export default function FormeDumbbells() {
  const ref = useRef(null);
  useFormeMotion(ref, overviewTilt);
 return <svg ref={ref} className="forme-dumbbells" viewBox="0 0 122.9557 126.7139" aria-hidden="true" style={{overflow:'visible'}}>
  <image href={asset('imgVector')} x={82.10424} y={42.92430} width={45.75162} height={53.88559} preserveAspectRatio="none" />
  <image href={asset('imgVector1')} x={79.73498} y={45.22302} width={44.05939} height={53.28787} preserveAspectRatio="none" />
  <image href={asset('imgVector2')} x={70.05221} y={47.77378} width={49.34427} height={54.05824} preserveAspectRatio="none" />
  <image href={asset('imgVector3')} x={57.31522} y={64.03579} width={48.67575} height={44.68141} preserveAspectRatio="none" />
  <image href={asset('imgVector4')} x={42.65924} y={72.70930} width={45.75162} height={53.88559} preserveAspectRatio="none" />
  <image href={asset('imgVector5')} x={40.28998} y={75.10271} width={44.05939} height={53.18359} preserveAspectRatio="none" />
  <image href={asset('imgVector6')} x={30.48057} y={77.65331} width={49.48486} height={53.95429} preserveAspectRatio="none" />
  <image href={asset('imgVector7')} x={86.73719} y={48.61797} width={35.45452} height={42.81279} preserveAspectRatio="none" />
  <image href={asset('imgVector8')} x={82.58741} y={51.00649} width={35.54840} height={43.13154} preserveAspectRatio="none" />
  <image href={asset('imgVector9')} x={75.70789} y={53.56024} width={38.03655} height={42.57452} preserveAspectRatio="none" />
  <image href={asset('imgVector10')} x={63.90090} y={70.54790} width={35.61320} height={31.65720} preserveAspectRatio="none" />
  <image href={asset('imgVector11')} x={47.17949} y={78.40297} width={35.45452} height={42.81279} preserveAspectRatio="none" />
  <image href={asset('imgVector12')} x={43.02971} y={80.79149} width={35.54840} height={43.13154} preserveAspectRatio="none" />
  <image href={asset('imgVector13')} x={36.26542} y={83.34524} width={37.91879} height={42.57452} preserveAspectRatio="none" />
  <image href={asset('imgVector14')} x={46.58838} y={-4.90190} width={45.89505} height={53.88559} preserveAspectRatio="none" />
  <image href={asset('imgVector15')} x={44.23448} y={-2.50849} width={44.05939} height={53.18359} preserveAspectRatio="none" />
  <image href={asset('imgVector16')} x={34.53777} y={0.04211} width={49.48486} height={53.95429} preserveAspectRatio="none" />
  <image href={asset('imgVector17')} x={21.79663} y={16.20959} width={48.81684} height={44.68141} preserveAspectRatio="none" />
  <image href={asset('imgVector18')} x={7.15874} y={24.88310} width={45.75162} height={53.88559} preserveAspectRatio="none" />
  <image href={asset('imgVector19')} x={4.78948} y={27.26692} width={44.05939} height={53.28787} preserveAspectRatio="none" />
  <image href={asset('imgVector20')} x={-4.89329} y={29.82711} width={49.34427} height={53.95429} preserveAspectRatio="none" />
  <image href={asset('imgVector21')} x={51.23669} y={0.79177} width={35.45452} height={42.81279} preserveAspectRatio="none" />
  <image href={asset('imgVector22')} x={47.08691} y={3.18029} width={35.54840} height={43.13154} preserveAspectRatio="none" />
  <image href={asset('imgVector23')} x={40.32262} y={5.73404} width={37.91879} height={42.57452} preserveAspectRatio="none" />
  <image href={asset('imgVector24')} x={28.40040} y={22.72170} width={35.61320} height={31.65720} preserveAspectRatio="none" />
  <image href={asset('imgVector25')} x={11.79169} y={30.57677} width={35.45452} height={42.81279} preserveAspectRatio="none" />
  <image href={asset('imgVector26')} x={7.64191} y={32.96529} width={35.54840} height={43.13154} preserveAspectRatio="none" />
  <image href={asset('imgVector27')} x={0.76239} y={35.51904} width={38.03655} height={42.57452} preserveAspectRatio="none" />
 </svg>;
}
