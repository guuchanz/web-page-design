/* Generates all local placeholder artwork as SVG. Deterministic. */
const fs = require("fs");
const path = require("path");

const OUT = path.resolve("public/images");
fs.mkdirSync(OUT, { recursive: true });

const write = (name, svg) => {
  fs.writeFileSync(path.join(OUT, name), svg.trim() + "\n");
};

/* Small deterministic PRNG so re-running produces identical files. */
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* Scene palettes: sky top, sky bottom, far hills, near hills, ground, accent */
const palettes = [
  ["#0b1440", "#2445dc", "#1c2f8f", "#142161", "#0b1440", "#e3b448"],
  ["#12306e", "#3a63ef", "#1d34b4", "#142161", "#0d1a4a", "#5f8bfa"],
  ["#0d2b4e", "#1f7a6b", "#14584f", "#0f3a36", "#082421", "#e3b448"],
  ["#241436", "#c8102e", "#8f1330", "#4a1030", "#1c0a22", "#e3b448"],
  ["#0b1440", "#5f8bfa", "#2445dc", "#1c2f8f", "#0f1a45", "#ffffff"],
  ["#123a5e", "#2f8fbf", "#1b5f85", "#123f5c", "#0a2438", "#e3b448"],
];

function scene({ w, h, seed, palette = seed % palettes.length, sun = true, grain = true }) {
  const r = rng(seed * 7919 + 13);
  const p = palettes[palette % palettes.length];
  const id = `s${seed}`;

  const ridge = (baseY, amp, color, opacity, steps = 7) => {
    let d = `M0 ${h} L0 ${baseY}`;
    for (let i = 1; i <= steps; i++) {
      const x = (w / steps) * i;
      const y = baseY + (r() - 0.5) * amp;
      const cx = x - w / steps / 2;
      d += ` Q${cx.toFixed(0)} ${(y - amp * 0.45).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)}`;
    }
    d += ` L${w} ${h} Z`;
    return `<path d="${d}" fill="${color}" opacity="${opacity}"/>`;
  };

  const sunR = h * (0.09 + r() * 0.05);
  const sunX = w * (0.16 + r() * 0.68);
  const sunY = h * (0.2 + r() * 0.16);

  const dots = Array.from({ length: 26 }, () => {
    const x = (r() * w).toFixed(0);
    const y = (r() * h * 0.62).toFixed(0);
    const rad = (0.6 + r() * 2.2).toFixed(1);
    return `<circle cx="${x}" cy="${y}" r="${rad}" fill="#fff" opacity="${(0.06 + r() * 0.3).toFixed(2)}"/>`;
  }).join("");

  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
  <defs>
    <linearGradient id="${id}sky" x1="0" y1="0" x2="0.25" y2="1">
      <stop offset="0" stop-color="${p[0]}"/>
      <stop offset="1" stop-color="${p[1]}"/>
    </linearGradient>
    <radialGradient id="${id}glow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="${p[5]}" stop-opacity="0.85"/>
      <stop offset="1" stop-color="${p[5]}" stop-opacity="0"/>
    </radialGradient>
    ${grain ? `<filter id="${id}g"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>` : ""}
  </defs>
  <rect width="${w}" height="${h}" fill="url(#${id}sky)"/>
  ${dots}
  ${sun ? `<circle cx="${sunX.toFixed(0)}" cy="${sunY.toFixed(0)}" r="${(sunR * 3.4).toFixed(0)}" fill="url(#${id}glow)"/><circle cx="${sunX.toFixed(0)}" cy="${sunY.toFixed(0)}" r="${sunR.toFixed(0)}" fill="${p[5]}" opacity="0.9"/>` : ""}
  ${ridge(h * 0.58, h * 0.16, p[2], 0.9)}
  ${ridge(h * 0.72, h * 0.13, p[3], 0.95)}
  ${ridge(h * 0.86, h * 0.09, p[4], 1)}
  ${grain ? `<rect width="${w}" height="${h}" filter="url(#${id}g)" opacity="0.05"/>` : ""}
</svg>`;
}

/* ---- Hero slides ---- */
[1, 2, 3].forEach((n) => write(`hero-${n}.svg`, scene({ w: 1920, h: 1080, seed: n * 31, palette: [0, 2, 5][n - 1] })));

/* ---- News thumbnails ---- */
[1, 2, 3, 4].forEach((n) => write(`news-${n}.svg`, scene({ w: 800, h: 500, seed: 100 + n * 17, palette: n + 1 })));

/* ---- Gallery ---- */
for (let n = 1; n <= 9; n++) {
  write(`gallery-${n}.svg`, scene({ w: 900, h: 700, seed: 300 + n * 23, palette: n }));
}

/* ---- About collage ---- */
write("about.svg", scene({ w: 900, h: 1100, seed: 777, palette: 1 }));

/* ---- Mega-menu feature cards ---- */
const features = [
  ["feature-report.svg", 4],
  ["feature-grant.svg", 0],
  ["feature-forum.svg", 5],
  ["feature-carbon.svg", 2],
];
features.forEach(([name, pal], i) => write(name, scene({ w: 640, h: 420, seed: 900 + i * 41, palette: pal })));

/* ---- Logo: a stylised lotus/shield monogram ---- */
write(
  "logo.svg",
  `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img">
  <defs>
    <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3a63ef"/>
      <stop offset="1" stop-color="#142161"/>
    </linearGradient>
  </defs>
  <path d="M32 2 58 12v22c0 15.4-10.6 25-26 30C16.6 59 6 49.4 6 34V12L32 2Z" fill="url(#lg)"/>
  <path d="M32 2 58 12v22c0 15.4-10.6 25-26 30C16.6 59 6 49.4 6 34V12L32 2Z" fill="none" stroke="#e3b448" stroke-width="1.5" opacity="0.9"/>
  <path d="M32 16c5.4 4.6 8.1 9.6 8.1 15 0 5.4-2.7 9.6-8.1 12.6-5.4-3-8.1-7.2-8.1-12.6 0-5.4 2.7-10.4 8.1-15Z" fill="#fff" opacity="0.95"/>
  <path d="M23 27c-4.4.9-7.2 3.3-8.4 7.2 4.5 1.2 7.9.2 10.2-3M41 27c4.4.9 7.2 3.3 8.4 7.2-4.5 1.2-7.9.2-10.2-3" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
  <circle cx="32" cy="48.5" r="2.6" fill="#e3b448"/>
</svg>`,
);

/* ---- Partner logos: neutral geometric marks + wordmark bars ---- */
const marks = [
  '<circle cx="22" cy="24" r="13"/><circle cx="22" cy="24" r="6.5" fill="#fff"/>',
  '<path d="M22 10 35 24 22 38 9 24Z"/>',
  '<rect x="9" y="11" width="26" height="26" rx="6"/><rect x="16" y="18" width="12" height="12" rx="3" fill="#fff"/>',
  '<path d="M9 34c0-9 5.8-16 13-16s13 7 13 16Z"/><rect x="20" y="8" width="4" height="10" rx="2"/>',
  '<path d="M22 9c7 5 11 10 11 15.5S29 35 22 39c-7-4-11-9-11-14.5S15 14 22 9Z"/>',
  '<rect x="9" y="24" width="7" height="14" rx="2"/><rect x="18.5" y="16" width="7" height="22" rx="2"/><rect x="28" y="9" width="7" height="29" rx="2"/>',
  '<path d="M11 36V16l11-7 11 7v20h-8V26h-6v10Z"/>',
  '<path d="M22 8l3.8 9.6L36 20l-8 6.6L30 37l-8-5.2L14 37l2-10.4L8 20l10.2-2.4Z"/>',
];
marks.forEach((mark, i) => {
  const barW = [78, 92, 66, 84, 72, 96, 70, 88][i];
  write(
    `partner-${i + 1}.svg`,
    `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 48" width="160" height="48" role="img">
  <g fill="currentColor" transform="translate(0 0) scale(0.83)">${mark}</g>
  <rect x="45" y="15" width="${barW}" height="7" rx="3.5" fill="currentColor" opacity="0.85"/>
  <rect x="45" y="27" width="${Math.round(barW * 0.62)}" height="5" rx="2.5" fill="currentColor" opacity="0.5"/>
</svg>`,
  );
});

/* ---- Subtle Thai-inspired lattice used as a section texture ---- */
write(
  "pattern.svg",
  `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="60" height="60">
  <g fill="none" stroke="#142161" stroke-width="1" opacity="0.5">
    <path d="M30 2 46 30 30 58 14 30Z"/>
    <path d="M30 14 38 30 30 46 22 30Z"/>
    <path d="M0 30h14M46 30h14M30 0v2M30 58v2"/>
  </g>
</svg>`,
);

console.log("images written:", fs.readdirSync(OUT).length);
