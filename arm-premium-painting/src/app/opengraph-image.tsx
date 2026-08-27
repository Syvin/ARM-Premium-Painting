import { ImageResponse } from 'next/og';

export const alt = 'ARM Premium Painting — painting contractor in Upper Marlboro, Maryland';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #0B2740 0%, #143B5E 55%, #12719E 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 16, height: 56, background: '#F7941D', borderRadius: 4, display: 'flex' }} />
          <div style={{ fontSize: 30, letterSpacing: 4, color: '#29ABE2', fontWeight: 700, display: 'flex' }}>
            ARM PREMIUM PAINTING
          </div>
        </div>
        <div style={{ fontSize: 74, fontWeight: 700, lineHeight: 1.05, marginTop: 34, display: 'flex' }}>
          Painting contractor in
        </div>
        <div style={{ fontSize: 74, fontWeight: 700, lineHeight: 1.05, color: '#F7941D', display: 'flex' }}>
          Upper Marlboro, MD
        </div>
        <div style={{ fontSize: 30, marginTop: 30, color: 'rgba(255,255,255,0.82)', display: 'flex' }}>
          Interior · Exterior · Cabinets · Drywall · Flooring
        </div>
        <div style={{ fontSize: 27, marginTop: 40, display: 'flex', gap: 26, color: 'rgba(255,255,255,0.72)' }}>
          <span>Licensed &amp; insured — MHIC #136627</span>
          <span>·</span>
          <span>(240) 981-4472</span>
        </div>
      </div>
    ),
    size,
  );
}
