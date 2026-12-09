import { ImageResponse } from 'next/og';
export const alt = '1 TO 4 LIMITED, Technology • Innovation • Enterprise';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() {
  return new ImageResponse(
    (<div style={{ width: '100%', height: '100%', background: '#060A11', color: '#EAF2FF', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 90, fontFamily: 'sans-serif' }}>
      <div style={{ fontSize: 40, color: '#22B8F0', letterSpacing: 6 }}>TECHNOLOGY • INNOVATION • ENTERPRISE</div>
      <div style={{ fontSize: 108, fontWeight: 800, marginTop: 24 }}>1 TO 4 LIMITED</div>
      <div style={{ fontSize: 40, color: '#93A6C4', marginTop: 20 }}>Technology solutions for every sector of business</div>
    </div>), size);
}
