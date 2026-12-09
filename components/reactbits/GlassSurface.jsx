'use client';

import { useEffect, useId, useRef, useState } from 'react';
import './GlassSurface.css';

// SVG refraction where Chromium supports backdrop-filter: url(); frosted glass everywhere else.
const supportsSVGFilters = id => {
  const ua = navigator.userAgent;
  if ((/Safari/.test(ua) && !/Chrome/.test(ua)) || /Firefox/.test(ua)) return false;
  const div = document.createElement('div');
  div.style.backdropFilter = `url(#${id})`;
  return div.style.backdropFilter !== '';
};

const GlassSurface = ({
  as: Tag = 'div',
  children,
  borderRadius = 20,
  borderWidth = 0.07,
  brightness = 50,
  opacity = 0.93,
  blur = 11,
  displace = 0,
  backgroundOpacity = 0,
  saturation = 1,
  distortionScale = -180,
  redOffset = 0,
  greenOffset = 10,
  blueOffset = 20,
  xChannel = 'R',
  yChannel = 'G',
  mixBlendMode = 'difference',
  className = '',
  style,
  ...rest
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const filterId = `glass-filter-${uid}`;
  const ref = useRef(null);
  const [svg, setSvg] = useState(false);
  const [map, setMap] = useState('');

  useEffect(() => {
    if (!supportsSVGFilters(filterId)) return undefined;
    setSvg(true);
    const el = ref.current;
    const draw = () => {
      const w = el.offsetWidth || 400;
      const h = el.offsetHeight || 60;
      const r = Math.min(borderRadius, w / 2, h / 2);
      const edge = Math.min(w, h) * (borderWidth * 0.5);
      const content = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg"><defs>
<linearGradient id="rg" x1="100%" y1="0%" x2="0%" y2="0%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient>
<linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient>
<filter id="sf" filterUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${blur}"/></filter></defs>
<rect x="0" y="0" width="${w}" height="${h}" fill="black"/>
<rect x="0" y="0" width="${w}" height="${h}" rx="${r}" fill="url(#rg)"/>
<rect x="0" y="0" width="${w}" height="${h}" rx="${r}" fill="url(#bg)" style="mix-blend-mode: ${mixBlendMode}"/>
<rect x="${edge}" y="${edge}" width="${w - edge * 2}" height="${h - edge * 2}" rx="${r}" fill="hsl(0 0% ${brightness}% / ${opacity})" filter="url(#sf)"/></svg>`;
      setMap(`data:image/svg+xml,${encodeURIComponent(content)}`);
    };
    const observer = new ResizeObserver(draw);
    observer.observe(el);
    draw();
    return () => observer.disconnect();
  }, [filterId, borderRadius, borderWidth, brightness, opacity, blur, mixBlendMode]);

  return (
    <Tag
      ref={ref}
      className={`glass-surface ${svg ? 'glass-surface--svg' : 'glass-surface--fallback'} ${className}`.trim()}
      style={{
        borderRadius: `${borderRadius}px`,
        '--glass-frost': backgroundOpacity,
        '--glass-saturation': saturation,
        '--filter-id': `url(#${filterId})`,
        ...style
      }}
      {...rest}
    >
      <svg className="glass-surface__filter" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB" x="0%" y="0%" width="100%" height="100%">
            <feImage href={map || undefined} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={distortionScale + redOffset} xChannelSelector={xChannel} yChannelSelector={yChannel} result="dispRed" />
            <feColorMatrix in="dispRed" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={distortionScale + greenOffset} xChannelSelector={xChannel} yChannelSelector={yChannel} result="dispGreen" />
            <feColorMatrix in="dispGreen" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="green" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={distortionScale + blueOffset} xChannelSelector={xChannel} yChannelSelector={yChannel} result="dispBlue" />
            <feColorMatrix in="dispBlue" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blue" />
            <feBlend in="red" in2="green" mode="screen" result="rg" />
            <feBlend in="rg" in2="blue" mode="screen" result="output" />
            <feGaussianBlur in="output" stdDeviation={displace} />
          </filter>
        </defs>
      </svg>
      {!svg && <span className="glass-surface__sheen" aria-hidden="true" />}
      {!svg && <span className="glass-surface__rim" aria-hidden="true" />}
      {children}
    </Tag>
  );
};

export default GlassSurface;
