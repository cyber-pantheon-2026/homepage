import React from 'react';

export default function PaperDefs() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: 'absolute', pointerEvents: 'none' }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* Deckled / torn paper edge: apply to a ::before paper layer, never to text */}
        <filter id="deckle" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        {/* Ink bleed for wax-seal glyphs and stamped text */}
        <filter id="ink-bleed">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="1.4" />
          <feGaussianBlur stdDeviation="0.25" />
        </filter>
      </defs>
    </svg>
  );
}
