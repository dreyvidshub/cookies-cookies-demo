/* ==========================================================================
   Cookies_cookies — escaparate animado, carrito y pedido por WhatsApp
   - Portada: palabra 3D + galleta ilustrada + ingredientes que vuelan
   - Cambio de sabor con transiciones, autoplay pausable y gesto de deslizar
   - Pedido guardado en el navegador y mensaje automático para WhatsApp
   ========================================================================== */
(() => {
  'use strict';

  const CONFIG = {
    whatsapp: '59177843085',                 // Bolivia: 591 + número, solo dígitos
    storageKey: 'cookies_cookies_order_v1',
    autoplayMs: 6000
  };
  const WA_HELLO = 'Hola Delii, quiero hacer un pedido de Cookies_cookies 🍪';

  /* ------------------------------------------------------------------------
     Sabores (datos reales de la marca)
     ------------------------------------------------------------------------ */
  const GOLD = ['#F7D08E', '#E4A75D', '#C9823C', '#A6612A'];
  const FLAVORS = [
    {
      id: 'clasica', name: 'Clásica con chips de chocolate', short: 'Clásica', word: 'CLÁSICA',
      price: 8, badge: 'La de siempre', photo: 'assets/img/flavor-clasica-480.webp', seed: 7,
      theme: { bg1: '#FFF6E2', bg2: '#FFE1A6', bg3: '#F4C26B', acc: '#D98A2B', sp1: '#FFFFFF', sp2: '#F7F2EA', sp3: '#DCD2C4' },
      letters: [{ wh: '#FFE7B6', wf: '#F2B55E', wl: '#DB8F37', ws: '#B36826', wd: '#8A4A17' }],
      cookie: {
        face: GOLD, side: [['#BC7836', 0], ['#7A4117', 1]], shade: '#5A2A0A', crumb: '#F6D9A2',
        freq: 0.05, bump: 3.2, crumble: 4,
        cracks: { c: '#7A3F14', f: '0.011 0.017', k: 7.5, a: 1.02, o: 0.42 },
        bite: -42, top: 'chips'
      },
      bits: [['chip', 6], ['chunk', 2], ['crumb', 4], ['mini', 2], ['drop', 3], ['spark', 4], ['heart', 2]]
    },
    {
      id: 'mixmix', name: 'Mix mix', short: 'Mix mix', word: 'MIX MIX', split: 3,
      price: 9, badge: 'Doble antojo', photo: 'assets/img/flavor-mixmix-480.webp', seed: 21,
      theme: { bg1: '#FFF3F7', bg2: '#FFD3E0', bg3: '#F5A2BD', acc: '#E9407E', sp1: '#FFFFFF', sp2: '#FBF2F5', sp3: '#E2CFD6' },
      letters: [
        { wh: '#FFE7B6', wf: '#F2B55E', wl: '#DB8F37', ws: '#B36826', wd: '#8A4A17' },
        { wh: '#BC8463', wf: '#8E5536', wl: '#703D23', ws: '#522814', wd: '#37190A' }
      ],
      cookie: {
        face: GOLD, side: [['#B57033', 0], ['#8C4C1E', 0.47], ['#4D2513', 0.53], ['#2E140A', 1]], shade: '#4A2108', crumb: '#F6D9A2',
        freq: 0.05, bump: 3.2, crumble: 4,
        cracks: { c: '#6E3712', f: '0.012 0.018', k: 7.5, a: 1, o: 0.3 },
        bite: -138, top: 'mix'
      },
      bits: [['chip', 4], ['wchip', 3], ['crumb', 3], ['crumbd', 2], ['mini', 1], ['minid', 1], ['drop', 2], ['heart', 3], ['spark', 3]]
    },
    {
      id: 'brownie', name: 'Brownie cookie', short: 'Brownie', word: 'BROWNIE',
      price: 10, badge: 'Muy chocolatosa', photo: 'assets/img/flavor-brownie-480.webp', seed: 33,
      theme: { bg1: '#FCF1EA', bg2: '#EED2C0', bg3: '#D4A487', acc: '#7A4126', sp1: '#A8673F', sp2: '#713B20', sp3: '#4A2312' },
      letters: [{ wh: '#C4885F', wf: '#8F5032', wl: '#713D23', ws: '#4F2614', wd: '#331608' }],
      cookie: {
        face: ['#8A4D2E', '#653220', '#4C2414', '#34170B'], side: [['#4C2414', 0], ['#251008', 1]], shade: '#1A0803', crumb: '#5C2C18',
        freq: 0.026, bump: 3.4, crumble: 4.5, gloss: 0.42,
        cracks: { c: '#1A0904', f: '0.012 0.019', k: 6.2, a: 1.08, o: 0.72 },
        bite: null, top: 'brownie'
      },
      bits: [['chunk', 6], ['chip', 4], ['crumbd', 4], ['dropc', 3], ['spark', 3], ['heart', 1]]
    },
    {
      id: 'oreo', name: 'Oreo', short: 'Oreo', word: 'OREO', isNew: true,
      price: 10, badge: 'Nueva', photo: 'assets/img/flavor-oreo-480.webp', seed: 45,
      theme: { bg1: '#F8F6FF', bg2: '#E2DCFF', bg3: '#BDB0F1', acc: '#6B57D6', sp1: '#FFFFFF', sp2: '#F4F1F8', sp3: '#D5CFDF' },
      letters: [{ wh: '#857471', wf: '#48393A', wl: '#2F2526', ws: '#1B1314', wd: '#0C0808' }],
      cookie: {
        face: ['#F1C580', '#DBA463', '#C08544', '#9D6632'], side: [['#AC6B30', 0], ['#6E3B15', 1]], shade: '#5A2A0A', crumb: '#F6D9A2',
        freq: 0.05, bump: 3, crumble: 4,
        cracks: { c: '#7A3F14', f: '0.012 0.018', k: 7, a: 1, o: 0.28 },
        bite: null, top: 'oreo'
      },
      bits: [['oreo', 4], ['crumbd', 5], ['drop', 3], ['chip', 2], ['wchip', 2], ['spark', 3], ['heart', 1]]
    }
  ];

  /* ------------------------------------------------------------------------
     Utilidades
     ------------------------------------------------------------------------ */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  const TAU = Math.PI * 2;
  const n1 = (v) => Math.round(v * 10) / 10;
  const waUrl = (text) => `https://wa.me/${CONFIG.whatsapp}` + (text ? `?text=${encodeURIComponent(text)}` : '');
  const formatBs = (v) => 'Bs ' + Number(v).toLocaleString('es-BO');
  const restart = (el, cls) => { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  const rgb01 = (hex) => {
    const v = parseInt(hex.slice(1), 16);
    return [(v >> 16) & 255, (v >> 8) & 255, v & 255].map((x) => (x / 255).toFixed(3));
  };

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Curva cerrada suave (Catmull-Rom → Bézier) a partir de puntos.
  function smooth(pts) {
    const n = pts.length;
    let d = `M${n1(pts[0][0])} ${n1(pts[0][1])}`;
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += `C${n1(p1[0] + (p2[0] - p0[0]) / 6)} ${n1(p1[1] + (p2[1] - p0[1]) / 6)} ` +
           `${n1(p2[0] - (p3[0] - p1[0]) / 6)} ${n1(p2[1] - (p3[1] - p1[1]) / 6)} ${n1(p2[0])} ${n1(p2[1])}`;
    }
    return d + 'Z';
  }

  // Curva abierta suave por puntos medios.
  function smoothOpen(pts) {
    let d = `M${n1(pts[0][0])} ${n1(pts[0][1])}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const p = pts[i], q = pts[i + 1];
      d += `Q${n1(p[0])} ${n1(p[1])} ${n1((p[0] + q[0]) / 2)} ${n1((p[1] + q[1]) / 2)}`;
    }
    const last = pts[pts.length - 1];
    return d + `L${n1(last[0])} ${n1(last[1])}`;
  }

  // Contorno orgánico (galletas, chips, migas).
  function organic(cx, cy, r, rnd, n = 32, jit = 0.03) {
    const p1 = rnd() * TAU, p2 = rnd() * TAU, pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU;
      const k = 1 + 0.026 * Math.sin(3 * a + p1) + 0.018 * Math.sin(5 * a + p2) + (rnd() * 2 - 1) * jit;
      pts.push([cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k]);
    }
    return smooth(pts);
  }

  /* ------------------------------------------------------------------------
     Galleta ilustrada (SVG con textura horneada)
     ------------------------------------------------------------------------ */
  let uid = 0;

  function texFilter(id, c, seed) {
    // Brillo en placas anchas (ruido suave aparte), no en cada grano.
    const gloss = c.gloss
      ? `<feTurbulence type="fractalNoise" baseFrequency="${(c.freq * 0.55).toFixed(4)}" numOctaves="2" seed="${seed + 5}" result="n2"/>` +
        `<feSpecularLighting in="n2" surfaceScale="${c.bump * 2.2}" specularConstant="${c.gloss}" specularExponent="24" lighting-color="#fff" result="p"><feDistantLight azimuth="225" elevation="38"/></feSpecularLighting>` +
        `<feComposite in="p" in2="g" operator="in" result="p2"/>` +
        `<feComposite in="s" in2="p2" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="s"/>`
      : '';
    return `<filter id="${id}t" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">` +
      `<feTurbulence type="fractalNoise" baseFrequency="${c.freq}" numOctaves="4" seed="${seed}" result="n"/>` +
      `<feDisplacementMap in="SourceGraphic" in2="n" scale="${c.crumble}" xChannelSelector="R" yChannelSelector="G" result="g"/>` +
      `<feDiffuseLighting in="n" surfaceScale="${c.bump}" diffuseConstant="1.1" lighting-color="#fff" result="l"><feDistantLight azimuth="225" elevation="56"/></feDiffuseLighting>` +
      `<feComposite in="g" in2="l" operator="arithmetic" k1="1.2" k2="0" k3="0" k4="-0.05" result="s"/>` +
      gloss +
      `<feComposite in="s" in2="g" operator="in"/></filter>`;
  }

  function crackFilter(id, cr, seed) {
    const [r, g, b] = rgb01(cr.c);
    return `<filter id="${id}k" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
      `<feTurbulence type="turbulence" baseFrequency="${cr.f}" numOctaves="2" seed="${seed + 11}"/>` +
      `<feColorMatrix type="matrix" values="0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} -${cr.k} 0 0 0 ${cr.a}"/></filter>`;
  }

  function biteCircles(cx, cy, R, deg) {
    const a = (deg * Math.PI) / 180, nx = Math.cos(a), ny = Math.sin(a), tx = -ny, ty = nx;
    const px = cx + nx * (R + 12), py = cy + ny * (R + 12);
    return [[-1, 35], [0, 44], [1, 35]].map(([k, r]) => ({ x: px + tx * k * 33, y: py + ty * k * 33, r }));
  }

  function spots(rnd, n, cx, cy, maxR, minD, avoid) {
    const out = [];
    let tries = 0;
    while (out.length < n && tries++ < n * 90) {
      const a = rnd() * TAU, r = Math.sqrt(rnd()) * maxR;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      if (avoid(x, y) || out.some((p) => Math.hypot(p[0] - x, p[1] - y) < minD)) continue;
      out.push([x, y]);
    }
    return out;
  }

  function chip(id, x, y, s, rot, rnd, kind, verts) {
    const d = organic(0, 0, s, rnd, verts, 0.2);
    const w = kind === 'w';
    return `<g transform="translate(${n1(x)} ${n1(y)})">` +
      `<path d="${d}" transform="translate(${n1(s * 0.18)} ${n1(s * 0.26)}) rotate(${n1(rot)})" fill="${w ? '#7A5630' : '#2A0F04'}" opacity="${w ? 0.32 : 0.45}" filter="url(#${id}b)"/>` +
      `<path d="${d}" transform="rotate(${n1(rot)})" fill="url(#${id}${w ? 'w' : 'c'})"/>` +
      `<ellipse cx="${n1(-s * 0.28)}" cy="${n1(-s * 0.32)}" rx="${n1(s * 0.34)}" ry="${n1(s * 0.16)}" transform="rotate(-32 ${n1(-s * 0.28)} ${n1(-s * 0.32)})" fill="#fff" opacity="${w ? 0.75 : 0.3}"/></g>`;
  }

  function chips(id, rnd, cx, cy, R, avoid, n, kindOf, size = [9, 17], verts = 7, minD = 38) {
    return spots(rnd, n, cx, cy, R * 0.8, minD, avoid)
      .map(([x, y]) => chip(id, x, y, size[0] + rnd() * (size[1] - size[0]), rnd() * 360, rnd, kindOf(x, y), verts))
      .join('');
  }

  // Mitad chocolate del Mix mix: frontera ondulada.
  function swirl(cx, cy, R, rnd) {
    const ph = rnd() * TAU, amp = 22 + rnd() * 10;
    const top = cy - R - 40, span = 2 * R + 80;
    const bx = (y) => {
      const t = (y - top) / span;
      return cx + 6 + Math.sin(t * Math.PI * 2.3 + ph) * amp - (t - 0.5) * 46;
    };
    const pts = [];
    for (let i = 0; i <= 16; i++) { const y = top + (i * span) / 16; pts.push([bx(y), y]); }
    const d = smoothOpen(pts) + `L${cx + R + 70} ${top + span}L${cx + R + 70} ${top}Z`;
    return { d, bx, isChoc: (x, y) => x > bx(y) };
  }

  function oreoHalf(x, y, rot) {
    return `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${rot})">` +
      `<ellipse cx="3" cy="9" rx="36" ry="23" fill="#0E0807" opacity=".45"/>` +
      `<ellipse cx="0" cy="6" rx="35" ry="22" fill="#F7F1E8"/>` +
      `<ellipse cx="0" cy="0" rx="35" ry="22" fill="url(#g-oreo)"/>` +
      `<ellipse cx="0" cy="0" rx="28.5" ry="17" fill="none" stroke="#5A4642" stroke-width="2" stroke-dasharray="2.6 3.2"/>` +
      `<ellipse cx="0" cy="0" rx="12" ry="7" fill="none" stroke="#5A4642" stroke-width="2"/>` +
      `<path d="M-25 -9C-15 -17 3 -20 15 -18" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2.5" stroke-linecap="round"/></g>`;
  }

  // Montaña de Oreo molida: la base va dentro de la textura horneada; migas y galletas encima.
  function oreoMound(id, rnd, cx, cy) {
    const mx = cx - 4, my = cy + 2, MR = 98;
    const base = `<path d="${organic(cx, cy + 9, MR + 4, rnd, 30, 0.05)}" fill="#1A1012" opacity=".55" filter="url(#${id}b)"/>` +
      `<path d="${organic(mx, my, MR, rnd, 30, 0.06)}" fill="#2A1D1C"/>`;
    const cols = ['#2B1E1D', '#3A2926', '#1B1110', '#45332E', '#231817', '#33241F', '#2F2220'];
    let s = '';
    for (let i = 0; i < 250; i++) {
      const a = rnd() * TAU, r = Math.pow(rnd(), 0.6) * (MR - 4);
      const x = mx + Math.cos(a) * r, y = my + Math.sin(a) * r * 0.96;
      const lit = x - mx + (y - my) < -30 && rnd() < 0.45;
      s += `<path d="${organic(x, y, 2 + rnd() * 4.6, rnd, 5, 0.35)}" fill="${lit ? '#5C4A44' : cols[i % cols.length]}"/>`;
    }
    for (let i = 0; i < 22; i++) {
      const a = rnd() * TAU, r = Math.pow(rnd(), 0.8) * (MR - 16);
      s += `<path d="${organic(mx + Math.cos(a) * r, my + Math.sin(a) * r, 2.2 + rnd() * 3.6, rnd, 5, 0.3)}" fill="#F6F0E6"/>`;
    }
    [[cx - 56, cy - 40, -28], [cx + 48, cy - 44, 22], [cx + 20, cy + 58, -8]].forEach(([x, y, r]) => { s += oreoHalf(x, y, r); });
    return { base, top: s };
  }

  function cookieSVG(f) {
    const c = f.cookie, id = `ck${++uid}`, rnd = mulberry32(f.seed * 7919);
    const cx = 200, cy = 200, R = 150;
    const outline = organic(cx, cy, R, rnd, 34, 0.02);
    const bites = c.bite == null ? null : biteCircles(cx, cy, R, c.bite);
    const avoid = (x, y) => !!bites && bites.some((b) => Math.hypot(b.x - x, b.y - y) < b.r + 18);
    const circles = (list, fill, grow = 0) => list.map((b) => `<circle cx="${n1(b.x)}" cy="${n1(b.y)}" r="${b.r + grow}" fill="${fill}"/>`).join('');

    const defs = [
      `<radialGradient id="${id}f" cx="40%" cy="34%" r="72%"><stop offset="0" stop-color="${c.face[0]}"/><stop offset=".5" stop-color="${c.face[1]}"/><stop offset=".84" stop-color="${c.face[2]}"/><stop offset="1" stop-color="${c.face[3]}"/></radialGradient>`,
      `<linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1">${c.side.map(([col, o]) => `<stop offset="${o}" stop-color="${col}"/>`).join('')}</linearGradient>`,
      `<radialGradient id="${id}h" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".36"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`,
      `<radialGradient id="${id}v" cx="50%" cy="50%" r="50%"><stop offset=".66" stop-color="${c.shade}" stop-opacity="0"/><stop offset="1" stop-color="${c.shade}" stop-opacity=".45"/></radialGradient>`,
      `<linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/></linearGradient>`,
      `<radialGradient id="${id}c" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="#7C4B30"/><stop offset=".45" stop-color="#4A2416"/><stop offset="1" stop-color="#22100A"/></radialGradient>`,
      `<radialGradient id="${id}w" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="#FFFDF6"/><stop offset=".55" stop-color="#F3E3C4"/><stop offset="1" stop-color="#D6BC90"/></radialGradient>`,
      `<clipPath id="${id}o"><path d="${outline}"/></clipPath>`,
      `<filter id="${id}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.8"/></filter>`,
      texFilter(id, c, f.seed)
    ];
    if (c.cracks) defs.push(crackFilter(id, c.cracks, f.seed));
    if (bites) {
      defs.push(`<mask id="${id}m" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="400"><rect width="400" height="400" fill="#fff"/>${circles(bites, '#000')}</mask>`);
      defs.push(`<mask id="${id}n" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="400">${circles(bites, '#fff', 10)}${circles(bites, '#000')}</mask>`);
    }

    let face = `<path d="${outline}" fill="url(#${id}f)"/>`;
    let top = '';
    if (c.top === 'chips') {
      top = chips(id, rnd, cx, cy, R, avoid, 13, () => 'd');
    } else if (c.top === 'mix') {
      defs.push(`<radialGradient id="${id}x" cx="62%" cy="40%" r="60%"><stop offset="0" stop-color="#97603F"/><stop offset=".6" stop-color="#6B3A22"/><stop offset="1" stop-color="#4A2615"/></radialGradient>`);
      const sw = swirl(cx, cy, R, rnd);
      const streak = (off, y0, y1, col, w, op) => {
        const pts = [];
        for (let i = 0; i <= 8; i++) { const y = y0 + ((y1 - y0) * i) / 8; pts.push([sw.bx(y) + off + Math.sin(i * 1.3) * 7, y]); }
        return `<path d="${smoothOpen(pts)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity="${op}" clip-path="url(#${id}o)"/>`;
      };
      face += `<path d="${sw.d}" fill="url(#${id}x)" clip-path="url(#${id}o)"/>` +
        streak(46, cy - 90, cy + 40, '#D9A060', 7, 0.6) +
        streak(-52, cy - 20, cy + 110, '#6B3A22', 6, 0.55);
      top = chips(id, rnd, cx, cy, R, avoid, 14, (x, y) => (sw.isChoc(x, y) && rnd() < 0.65 ? 'w' : 'd'));
    } else if (c.top === 'brownie') {
      top = chips(id, rnd, cx, cy, R, avoid, 8, () => 'd', [13, 23], 5, 52);
    } else if (c.top === 'oreo') {
      const m = oreoMound(id, rnd, cx, cy);
      face += m.base;
      top = m.top;
    }

    const body =
      `<g transform="translate(7 12)"><path d="${outline}" fill="url(#${id}s)" filter="url(#${id}t)"/></g>` +
      `<g filter="url(#${id}t)">${face}</g>` +
      (c.cracks ? `<rect x="30" y="30" width="340" height="340" filter="url(#${id}k)" clip-path="url(#${id}o)" opacity="${c.cracks.o}"/>` : '') +
      (bites ? `<g mask="url(#${id}n)"><path d="${outline}" fill="${c.crumb}" filter="url(#${id}t)"/></g>` : '') +
      `<g clip-path="url(#${id}o)"><ellipse cx="${cx - 38}" cy="${cy - 46}" rx="${R * 0.82}" ry="${R * 0.68}" fill="url(#${id}h)"/><path d="${outline}" fill="url(#${id}v)"/></g>` +
      `<path d="${outline}" fill="none" stroke="url(#${id}r)" stroke-width="3.5"/>` +
      top;

    return `<svg class="ck__svg" viewBox="0 0 400 400" aria-hidden="true" focusable="false"><defs>${defs.join('')}</defs>` +
      (bites ? `<g mask="url(#${id}m)">${body}</g>` : body) + '</svg>';
  }

  /* ------------------------------------------------------------------------
     Salpicadura (leche o chocolate, según el sabor)
     ------------------------------------------------------------------------ */
  function finger(bx, by, deg, L, w, rt) {
    const a = (deg * Math.PI) / 180, sg = Math.sign(deg) || 1;
    const ux = Math.sin(a), uy = -Math.cos(a);
    const nx = Math.cos(a), ny = Math.sin(a);
    const bend = 0.2 * sg;
    const tx = bx + ux * L + nx * L * bend, ty = by + uy * L + ny * L * bend;
    const mx = bx + ux * L * 0.55 + nx * L * bend * 0.3, my = by + uy * L * 0.55 + ny * L * bend * 0.3;
    let dx = tx - mx, dy = ty - my;
    const dl = Math.hypot(dx, dy); dx /= dl; dy /= dl;
    const lx = dy, ly = -dx;
    const b1 = [bx + uy * w, by - ux * w], b2 = [bx - uy * w, by + ux * w];
    const p1 = [tx + lx * rt, ty + ly * rt], p2 = [tx + dx * rt, ty + dy * rt], p3 = [tx - lx * rt, ty - ly * rt];
    const k = rt * 0.55, P = (p) => `${n1(p[0])} ${n1(p[1])}`;
    const d = `M${P(b1)}Q${P([mx + lx * w * 0.42, my + ly * w * 0.42])} ${P(p1)}` +
      `C${P([p1[0] + dx * k, p1[1] + dy * k])} ${P([p2[0] + lx * k, p2[1] + ly * k])} ${P(p2)}` +
      `C${P([p2[0] - lx * k, p2[1] - ly * k])} ${P([p3[0] + dx * k, p3[1] + dy * k])} ${P(p3)}` +
      `Q${P([mx - lx * w * 0.42, my - ly * w * 0.42])} ${P(b2)}Z`;
    const h0 = [b1[0] + (p1[0] - b1[0]) * 0.3 - lx * 3, b1[1] + (p1[1] - b1[1]) * 0.3 - ly * 3];
    const h1 = [b1[0] + (p1[0] - b1[0]) * 0.82 - lx * 2, b1[1] + (p1[1] - b1[1]) * 0.82 - ly * 2];
    const hl = `M${P(h0)}Q${P([mx + lx * w * 0.2, my + ly * w * 0.2])} ${P(h1)}`;
    const gap = rt + 12 + L * 0.08;
    return { d, hl, dx: tx + dx * gap, dy: ty + dy * gap };
  }

  function splashSVG(kind) {
    if (kind === 'lip') {
      return '<svg viewBox="0 0 600 300" aria-hidden="true" focusable="false">' +
        '<path class="spl-fill" d="M146 268C176 250 206 254 232 246c26-8 42 2 68-6 26-8 44 4 70-4 28-8 52 6 84 26-60 26-246 26-308 6Z"/>' +
        '<path d="M190 254c20-6 36-4 52-8M340 244c18-3 30 0 44-2" stroke="#fff" stroke-opacity=".7" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<circle class="spl-fill" cx="176" cy="226" r="7"/><circle class="spl-fill" cx="424" cy="222" r="6"/><circle class="spl-fill" cx="300" cy="212" r="5"/>' +
        '</svg>';
    }
    const F = [[124, 248, -60, 104, 15, 7.5], [160, 236, -40, 142, 17.5, 8.8], [204, 224, -22, 124, 14.5, 7.2], [246, 216, -9, 94, 11.5, 6.2]];
    let fingers = '', drops = '', hls = '';
    F.concat(F.map(([x, y, a, L, w, r]) => [600 - x, y, -a, L, w, r])).forEach(([x, y, a, L, w, rt]) => {
      const fp = finger(x, y, a, L, w, rt);
      fingers += `<path class="spl-fill" d="${fp.d}"/>`;
      hls += `<path d="${fp.hl}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>`;
      drops += `<circle class="spl-fill" cx="${n1(fp.dx)}" cy="${n1(fp.dy)}" r="${n1(rt * 0.9)}"/>`;
    });
    return '<svg viewBox="0 0 600 300" aria-hidden="true" focusable="false"><defs>' +
      '<linearGradient id="splG" x1="0" y1="60" x2="0" y2="290" gradientUnits="userSpaceOnUse">' +
      '<stop offset="0" style="stop-color:var(--sp1)"/><stop offset=".55" style="stop-color:var(--sp2)"/><stop offset="1" style="stop-color:var(--sp3)"/>' +
      '</linearGradient></defs>' +
      '<ellipse class="spl-fill" cx="300" cy="262" rx="236" ry="30"/>' +
      '<path class="spl-fill" d="M84 262C130 216 214 198 300 198s170 18 216 64Z"/>' +
      fingers + drops + hls + '</svg>';
  }

  /* ------------------------------------------------------------------------
     Palabra 3D e ingredientes
     ------------------------------------------------------------------------ */
  function wordHTML(f) {
    return Array.from(f.word).map((ch, i) => {
      if (ch === ' ') return `<span class="wl wl--sp" style="--i:${i}"></span>`;
      const p = f.letters[f.split != null && i > f.split ? 1 : 0];
      const r = ((i * 47) % 23) - 11;
      return `<span class="wl" data-ch="${ch}" style="--i:${i};--r:${r}deg;--wh:${p.wh};--wf:${p.wf};--wl:${p.wl};--ws:${p.ws};--wd:${p.wd}">${ch}</span>`;
    }).join('');
  }

  const PT = {
    chip: ['p-chip', 4.4, 6.6], wchip: ['p-wchip', 3.8, 5.4], chunk: ['p-chunk', 5.2, 7.6],
    crumb: ['p-crumb', 4, 6], crumbd: ['p-crumbd', 3.6, 5.4], mini: ['p-mini', 7.6, 10],
    minid: ['p-minid', 7.6, 10], oreo: ['p-oreo', 7.6, 10.4], drop: ['p-drop', 2.8, 4.2],
    dropc: ['p-dropc', 2.8, 4.2], heart: ['p-heart', 2.8, 3.8], spark: ['p-spark', 2.3, 3.4]
  };

  function particlesFor(f) {
    const rnd = mulberry32(f.seed * 104729 + 7);
    const list = [];
    f.bits.forEach(([t, n]) => { for (let i = 0; i < n; i++) list.push(t); });
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    const GA = 2.39996323, a0 = rnd() * TAU, CX = 50, CY = 44;
    let back = '', front = '', blurred = 0;
    list.forEach((t, i) => {
      const [sym, s0, s1] = PT[t];
      const a = a0 + i * GA, k = 0.52 + rnd() * 0.48;
      let x = CX + Math.cos(a) * 47 * k;
      let y = CY + Math.sin(a) * 41 * k;
      if (y > 70 && Math.abs(x - 50) < 34) y = 62 - rnd() * 14;
      x = Math.min(96, Math.max(4, x));
      y = Math.min(84, Math.max(5, y));
      let s = s0 + rnd() * (s1 - s0);
      const isFront = i % 3 === 0 || t === 'spark';
      let cls = '', extra = '';
      if (s1 >= 6 && isFront && blurred === 0) { cls = ' ptl--blur'; s *= 1.45; extra = ';--bl:2.6px'; blurred = 1; }
      else if (s1 >= 6 && !isFront && blurred === 1) { cls = ' ptl--blur'; s *= 0.78; extra = ';--bl:1.6px'; blurred = 2; }
      const r = Math.round(rnd() * 360 - 180);
      const dx = CX - x, dy = CY - y;
      const style = `--x:${n1(x)};--y:${n1(y)};--s:${s.toFixed(2)};--r:${r}deg;--fx:${n1(dx)}cqw;--fy:${n1(dy)}cqh;` +
        `--ox:${n1(-dx * 0.7)}cqw;--oy:${n1(-dy * 0.7)}cqh;--d:${i * 26}ms;--bd:${(3.4 + rnd() * 3).toFixed(2)}s;` +
        `--bdl:${(-rnd() * 4).toFixed(2)}s;--ba:${(3 + rnd() * 7).toFixed(1)}px${extra}`;
      const html = `<span class="ptl is-in ptl--${t}${cls}" style="${style}"><svg viewBox="0 0 100 100" focusable="false"><use href="#${sym}"/></svg></span>`;
      if (isFront) front += html; else back += html;
    });
    return { back, front };
  }

  /* ------------------------------------------------------------------------
     Escaparate de la portada
     ------------------------------------------------------------------------ */
  const hero = $('.hero');

  // El tema vive en la portada: solo ella recalcula estilos durante la transición.
  function applyTheme(f) {
    const st = (hero || root).style;
    Object.entries(f.theme).forEach(([k, v]) => st.setProperty(`--${k}`, v));
  }
  const stage = $('#stage');
  let heroApi = null;

  if (stage) heroApi = initHero();

  function initHero() {
    const wordLayer = $('#wordLayer'), backLayer = $('#backLayer'), frontLayer = $('#frontLayer'), cookieLayer = $('#cookieLayer');
    const picker = $('#picker'), thumbs = $$('.thumb', picker), live = $('#stageLive');
    const tag = $('#priceTag'), tagK = $('#tagK'), tagV = $('#tagV'), tagNew = $('#tagNew');
    const heroWa = $('#heroWa'), autoBtn = $('#autoToggle');
    const reduced = reduceMQ.matches;
    const state = { current: -1, userPaused: false, hover: false, focus: false, inView: true };

    cookieLayer.insertAdjacentHTML('beforeend',
      `<div class="splash splash--back">${splashSVG('back')}</div><div class="splash splash--lip">${splashSVG('lip')}</div>`);
    const splBack = $('.splash--back', cookieLayer), splLip = $('.splash--lip', cookieLayer);

    picker.style.setProperty('--auto', `${CONFIG.autoplayMs}ms`);
    if (reduced) {
      picker.classList.remove('is-auto');
      autoBtn.hidden = true;
    }

    const retire = (el, cls, ms) => {
      el.classList.remove('is-in', 'is-idle');
      el.classList.add(cls);
      window.setTimeout(() => el.remove(), reduced ? 0 : ms);
    };

    function fitWord(word) {
      const W = stage.clientWidth, H = stage.clientHeight;
      if (!W || !H) return;
      word.style.fontSize = '100px';
      const w = word.scrollWidth || 1;
      const cap = window.innerWidth <= 980 ? 0.2 : 0.24;
      word.style.fontSize = `${Math.min((100 * W * 0.92) / w, H * cap).toFixed(1)}px`;
    }
    const fitAll = () => $$('.word:not(.is-out)', wordLayer).forEach(fitWord);

    function show(i, dir, announce) {
      const total = FLAVORS.length;
      i = ((i % total) + total) % total;
      if (i === state.current) return;
      const first = state.current === -1;
      const f = FLAVORS[i];
      dir = dir || (i > state.current ? 1 : -1);
      state.current = i;
      applyTheme(f);

      // Palabra 3D
      $$('.word', wordLayer).forEach((w) => { if (!w.classList.contains('is-out')) retire(w, 'is-out', 900); });
      const word = document.createElement('div');
      word.className = 'word is-in';
      word.innerHTML = wordHTML(f);
      wordLayer.appendChild(word);
      fitWord(word);
      window.setTimeout(() => {
        if (word.isConnected && word.classList.contains('is-in')) word.classList.replace('is-in', 'is-idle');
      }, 1300 + f.word.length * 55);

      // Galleta que entra rodando
      $$('.ck', cookieLayer).forEach((c) => {
        if (c.classList.contains('is-out')) return;
        c.style.setProperty('--dir', dir);
        retire(c, 'is-out', 700);
      });
      const ck = document.createElement('div');
      ck.className = 'ck is-in';
      ck.style.setProperty('--dir', dir);
      ck.innerHTML = `<div class="ck__float">${cookieSVG(f)}</div>`;
      cookieLayer.insertBefore(ck, splLip);

      // Ingredientes: salen volando y entran los nuevos
      [backLayer, frontLayer].forEach((layer) => $$('.ptl', layer).forEach((p) => {
        if (!p.classList.contains('is-out')) retire(p, 'is-out', 650);
      }));
      const ps = particlesFor(f);
      backLayer.insertAdjacentHTML('beforeend', ps.back);
      frontLayer.insertAdjacentHTML('beforeend', ps.front);

      restart(splBack, 'is-splash');
      restart(splLip, 'is-splash');

      // Etiqueta de precio
      tagK.textContent = f.badge;
      tagV.textContent = String(f.price);
      tagNew.hidden = !f.isNew;
      tag.setAttribute('aria-label', `Agregar ${f.name} al pedido, ${formatBs(f.price)}`);
      restart(tag, 'is-pop');

      thumbs.forEach((t, k) => t.setAttribute('aria-pressed', String(k === i)));
      if (heroWa) heroWa.href = waUrl(`${WA_HELLO}\nSe me antojó la ${f.name} (${formatBs(f.price)}).`);
      if (!first && announce) live.textContent = `${f.name}, ${formatBs(f.price)}.`;
    }

    function updatePause() {
      const paused = state.userPaused || state.hover || state.focus || !state.inView || document.hidden ||
        root.classList.contains('modal-open') || root.classList.contains('menu-open');
      picker.classList.toggle('is-paused', paused);
    }

    // El aro de progreso del sabor activo marca el tiempo del autoplay.
    picker.addEventListener('animationend', (e) => {
      if (e.animationName !== 'ring' || !e.target.closest('.thumb[aria-pressed="true"]')) return;
      show(state.current + 1, 1, false);
    });

    thumbs.forEach((t, k) => t.addEventListener('click', () => show(k, k > state.current ? 1 : -1, true)));
    $$('.picker__arrow', picker).forEach((b) => b.addEventListener('click', () => {
      const step = Number(b.dataset.step);
      show(state.current + step, step, true);
    }));
    picker.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (!e.target.closest('.thumb')) return;
      e.preventDefault();
      const step = e.key === 'ArrowRight' ? 1 : -1;
      show(state.current + step, step, true);
      thumbs[state.current].focus();
    });

    autoBtn.addEventListener('click', () => {
      state.userPaused = !state.userPaused;
      autoBtn.setAttribute('aria-pressed', String(state.userPaused));
      autoBtn.setAttribute('aria-label', state.userPaused ? 'Reanudar el cambio automático de sabores' : 'Pausar el cambio automático de sabores');
      updatePause();
    });

    [picker, tag].forEach((el) => {
      el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { state.hover = true; updatePause(); } });
      el.addEventListener('pointerleave', () => { state.hover = false; updatePause(); });
    });
    picker.addEventListener('focusin', () => { state.focus = true; updatePause(); });
    picker.addEventListener('focusout', (e) => {
      if (!picker.contains(e.relatedTarget)) { state.focus = false; updatePause(); }
    });
    document.addEventListener('visibilitychange', updatePause);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        state.inView = entry.isIntersecting;
        updatePause();
      }, { threshold: 0.2 }).observe(stage);
    }

    // Deslizar para cambiar de sabor
    let sx = null, sy = 0;
    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.picker, .tag')) return;
      sx = e.clientX; sy = e.clientY;
    });
    stage.addEventListener('pointerup', (e) => {
      if (sx == null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      sx = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        const step = dx < 0 ? 1 : -1;
        show(state.current + step, step, true);
      }
    });
    stage.addEventListener('pointercancel', () => { sx = null; });

    // Parallax con el puntero y con el scroll
    if (!reduced) {
      let raf = 0, px = 0, py = 0;
      hero.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = stage.getBoundingClientRect();
        px = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
        py = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
        if (!raf) raf = requestAnimationFrame(() => {
          raf = 0;
          stage.style.setProperty('--px', px.toFixed(3));
          stage.style.setProperty('--py', py.toFixed(3));
        });
      });
      hero.addEventListener('pointerleave', () => {
        stage.style.setProperty('--px', '0');
        stage.style.setProperty('--py', '0');
      });
      let sraf = 0;
      window.addEventListener('scroll', () => {
        if (sraf || !state.inView) return;
        sraf = requestAnimationFrame(() => {
          sraf = 0;
          const v = Math.min(1, Math.max(0, window.scrollY / Math.max(1, hero.offsetHeight)));
          stage.style.setProperty('--sy', v.toFixed(3));
        });
      }, { passive: true });
    }

    if ('ResizeObserver' in window) new ResizeObserver(fitAll).observe(stage);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);

    tag.addEventListener('click', () => {
      const f = FLAVORS[state.current];
      addToCart(f.id, tag);
      restart(tag, 'is-pop');
    });

    show(0, 1, false);
    updatePause();
    return { updatePause, current: () => FLAVORS[state.current] };
  }

  // Galleta del bloque final
  const ctaCookie = $('#ctaCookie');
  if (ctaCookie) ctaCookie.innerHTML = cookieSVG(FLAVORS[0]);

  /* ------------------------------------------------------------------------
     Encabezado, navegación activa y menú móvil
     ------------------------------------------------------------------------ */
  const header = $('#siteHeader');
  const navLinks = $$('.nav .nav__a');
  const navSections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  let scrollTick = false;

  function updateScrollUI() {
    scrollTick = false;
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 10);
    if (!navSections.length) return;
    let currentId = '#' + navSections[0].id;
    const marker = window.scrollY + window.innerHeight * 0.35;
    navSections.forEach((s) => { if (s.offsetTop <= marker) currentId = '#' + s.id; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6) {
      currentId = '#' + navSections[navSections.length - 1].id;
    }
    navLinks.forEach((a) => {
      const on = a.getAttribute('href') === currentId;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', () => {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(updateScrollUI);
  }, { passive: true });
  window.addEventListener('resize', updateScrollUI);
  updateScrollUI();

  const navToggle = $('#navToggle');
  const mobileMenu = $('#mobileMenu');
  const pageRegions = $$('main, .ftr');

  function setMenu(open) {
    if (!mobileMenu || !navToggle) return;
    mobileMenu.hidden = !open;
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    root.classList.toggle('menu-open', open);
    pageRegions.forEach((r) => { if (open) r.setAttribute('inert', ''); else r.removeAttribute('inert'); });
    if (open) {
      const first = mobileMenu.querySelector('a');
      if (first) window.setTimeout(() => first.focus({ preventScroll: true }), 30);
    }
    if (heroApi) heroApi.updatePause();
  }
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => setMenu(mobileMenu.hidden));
    mobileMenu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.hidden) { setMenu(false); navToggle.focus(); }
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 980 && !mobileMenu.hidden) setMenu(false); });
  }

  /* ------------------------------------------------------------------------
     Revelado al hacer scroll
     ------------------------------------------------------------------------ */
  const revealEls = $$('[data-reveal]');
  if (!('IntersectionObserver' in window) || reduceMQ.matches) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        obs.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  }

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------------
     Pedido: carrito, diálogo y mensaje de WhatsApp
     ------------------------------------------------------------------------ */
  const products = {};
  FLAVORS.forEach((f) => { products[f.id] = { id: f.id, name: f.name, price: f.price, thumb: f.photo }; });

  let cart = {};
  try {
    const saved = JSON.parse(window.localStorage.getItem(CONFIG.storageKey) || '{}');
    if (saved && typeof saved === 'object') {
      Object.keys(saved).forEach((id) => {
        const q = Math.floor(Number(saved[id]));
        if (products[id] && isFinite(q) && q > 0) cart[id] = Math.min(q, 99);
      });
    }
  } catch (err) { cart = {}; }

  const cartBtn = $('#cartBtn'), cartCount = $('#cartCount');
  const cartFab = $('#cartFab'), cartFabCount = $('#cartFabCount'), cartFabTotal = $('#cartFabTotal');
  const srStatus = $('#srStatus');
  const orderDialog = $('#orderDialog'), orderEmpty = $('#orderEmpty'), orderBody = $('#orderBody');
  const orderItems = $('#orderItems'), orderTotal = $('#orderTotal'), sendOrder = $('#sendOrder');
  const orderForm = $('#orderForm'), orderName = $('#orderName'), orderNotes = $('#orderNotes'), clearOrder = $('#clearOrder');
  const toast = $('#toast'), toastMsg = $('#toastMsg'), toastImg = $('#toastImg'), toastBtn = $('#toastBtn');
  let lastTrigger = null, toastTimer = 0;

  const itemCount = () => Object.keys(cart).reduce((s, id) => s + cart[id], 0);
  const cartTotal = () => Object.keys(cart).reduce((s, id) => s + products[id].price * cart[id], 0);
  const plural = (n) => (n === 1 ? '1 galleta' : `${n} galletas`);
  const escapeHtml = (v) => String(v).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  function persist() {
    try { window.localStorage.setItem(CONFIG.storageKey, JSON.stringify(cart)); } catch (err) { /* sigue en memoria */ }
  }

  function announce(msg) {
    if (!srStatus) return;
    srStatus.textContent = '';
    window.setTimeout(() => { srStatus.textContent = msg; }, 30);
  }

  function updateIndicators() {
    const n = itemCount(), total = cartTotal();
    if (cartCount) {
      cartCount.textContent = String(n);
      cartCount.classList.toggle('is-empty', n === 0);
    }
    if (cartBtn) cartBtn.setAttribute('aria-label', n ? `Mi pedido: ${plural(n)}, total ${formatBs(total)}` : 'Mi pedido: vacío');
    if (cartFab) {
      cartFab.hidden = n === 0;
      if (cartFabCount) cartFabCount.textContent = String(n);
      if (cartFabTotal) cartFabTotal.textContent = formatBs(total);
      cartFab.setAttribute('aria-label', `Ver mi pedido: ${plural(n)}, total ${formatBs(total)}`);
    }
  }

  function buildMessage() {
    const lines = ['¡Hola, Delii! 🍪 Quiero hacer este pedido de Cookies_cookies:', ''];
    Object.keys(cart).forEach((id) => {
      lines.push(`• ${cart[id]} × ${products[id].name} — ${formatBs(products[id].price * cart[id])}`);
    });
    lines.push('', `Total: ${formatBs(cartTotal())}`);
    const name = orderName ? orderName.value.trim() : '';
    const notes = orderNotes ? orderNotes.value.trim() : '';
    const del = orderForm ? orderForm.querySelector('input[name="delivery"]:checked') : null;
    if (name) lines.push('', `Nombre: ${name}`);
    lines.push(`Entrega: ${del ? del.value : 'Coordinar entrega'}`);
    if (notes) lines.push(`Notas: ${notes}`);
    lines.push('', '¡Gracias!');
    return lines.join('\n');
  }

  function updateSendLink() {
    if (!sendOrder) return;
    sendOrder.href = itemCount() ? waUrl(buildMessage()) : '#';
  }

  function renderCart(focusSel) {
    if (!orderItems) return;
    const empty = itemCount() === 0;
    orderEmpty.hidden = !empty;
    orderBody.hidden = empty;
    if (empty) {
      orderItems.innerHTML = '';
      orderTotal.textContent = formatBs(0);
      updateSendLink();
      return;
    }
    orderItems.innerHTML = Object.keys(cart).map((id) => {
      const p = products[id], q = cart[id], name = escapeHtml(p.name);
      return `<li class="item" data-id="${id}">` +
        `<img class="item__pic" src="${p.thumb}" width="56" height="56" alt="" loading="lazy">` +
        `<div><p class="item__name">${name}</p><p class="item__unit">${formatBs(p.price)} c/u</p>` +
        `<button type="button" class="item__rm" data-remove="${id}" aria-label="Quitar ${name} del pedido">Quitar</button></div>` +
        `<div class="item__aside"><div class="qty" role="group" aria-label="Cantidad de ${name}">` +
        `<button type="button" data-dec="${id}" aria-label="Quitar una unidad de ${name}"><svg class="icon" aria-hidden="true"><use href="#i-minus"/></svg></button>` +
        `<span class="qty__num">${q}</span>` +
        `<button type="button" data-inc="${id}" aria-label="Agregar una unidad de ${name}"><svg class="icon" aria-hidden="true"><use href="#i-plus"/></svg></button>` +
        `</div><p class="item__total">${formatBs(p.price * q)}</p></div></li>`;
    }).join('');
    orderTotal.textContent = formatBs(cartTotal());
    updateSendLink();
    if (focusSel) {
      const t = orderItems.querySelector(focusSel) || orderDialog.querySelector('[data-close-dialog]');
      if (t) t.focus();
    }
  }

  function openDialog(trigger) {
    if (!orderDialog) return;
    if (mobileMenu && !mobileMenu.hidden) setMenu(false);
    lastTrigger = trigger || document.activeElement;
    renderCart();
    if (!orderDialog.open) {
      if (typeof orderDialog.showModal === 'function') orderDialog.showModal();
      else orderDialog.setAttribute('open', '');
    }
    root.classList.add('modal-open');
    hideToast();
    if (heroApi) heroApi.updatePause();
  }

  function closeDialog() {
    if (!orderDialog || !orderDialog.open) return;
    if (typeof orderDialog.close === 'function') orderDialog.close();
    else orderDialog.removeAttribute('open');
  }

  function hideToast() {
    if (!toast) return;
    toast.classList.remove('is-on');
    window.clearTimeout(toastTimer);
  }

  function showToast(p) {
    if (!toast) return;
    toastImg.src = p.thumb;
    toastMsg.textContent = `${p.name} agregada · ${plural(itemCount())} · ${formatBs(cartTotal())}`;
    toast.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(hideToast, 3200);
  }

  function bumpCart() {
    restart(cartBtn, 'is-bump');
  }

  function flyToCart(fromEl, src) {
    if (!fromEl || !cartBtn || reduceMQ.matches) { bumpCart(); return; }
    const a = fromEl.getBoundingClientRect(), b = cartBtn.getBoundingClientRect();
    if (!a.width || !b.width) { bumpCart(); return; }
    const s = 58;
    const fly = document.createElement('div');
    fly.className = 'fly';
    fly.innerHTML = `<img src="${src}" alt="">`;
    fly.style.left = `${a.left + a.width / 2 - s / 2}px`;
    fly.style.top = `${a.top + a.height / 2 - s / 2}px`;
    document.body.appendChild(fly);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const anim = fly.animate([
      { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 140}px) scale(1.05) rotate(200deg)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(.3) rotate(380deg)`, opacity: 0.7 }
    ], { duration: 820, easing: 'cubic-bezier(.45, 0, .35, 1)' });
    anim.onfinish = () => { fly.remove(); bumpCart(); };
  }

  function addToCart(id, fromEl) {
    const p = products[id];
    if (!p) return;
    cart[id] = Math.min((cart[id] || 0) + 1, 99);
    persist();
    updateIndicators();
    renderCart();
    flyToCart(fromEl, p.thumb);
    showToast(p);
    announce(`${p.name} agregada al pedido. Llevas ${plural(itemCount())}, total ${formatBs(cartTotal())}.`);
  }

  $$('[data-add]').forEach((btn) => {
    let t = 0;
    btn.addEventListener('click', () => {
      const card = btn.closest('.card');
      addToCart(btn.dataset.add, card ? $('.card__photo', card) : btn);
      const label = $('.add-btn__txt', btn);
      if (label) label.textContent = '¡Listo!';
      btn.classList.add('is-added');
      window.clearTimeout(t);
      t = window.setTimeout(() => {
        if (label) label.textContent = 'Agregar';
        btn.classList.remove('is-added');
      }, 1300);
    });
  });

  if (cartBtn) cartBtn.addEventListener('click', () => openDialog(cartBtn));
  if (cartFab) cartFab.addEventListener('click', () => openDialog(cartFab));
  if (toastBtn) toastBtn.addEventListener('click', () => openDialog(cartBtn));

  if (orderDialog) {
    orderDialog.addEventListener('click', (e) => {
      if (e.target === orderDialog) { closeDialog(); return; }
      const closeBtn = e.target.closest('[data-close-dialog]');
      if (!closeBtn) return;
      const go = closeBtn.getAttribute('data-go');
      closeDialog();
      if (go) {
        window.setTimeout(() => {
          const target = $(go);
          if (target) target.scrollIntoView({ behavior: reduceMQ.matches ? 'auto' : 'smooth', block: 'start' });
        }, 40);
      }
    });
    orderDialog.addEventListener('close', () => {
      root.classList.remove('modal-open');
      if (heroApi) heroApi.updatePause();
      let back = lastTrigger;
      if (!back || back.hidden || !back.isConnected) back = cartBtn;
      if (back && typeof back.focus === 'function') back.focus({ preventScroll: true });
    });
  }

  if (orderItems) {
    orderItems.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]'), rm = e.target.closest('[data-remove]');
      if (!inc && !dec && !rm) return;
      const id = (inc || dec || rm).dataset[inc ? 'inc' : dec ? 'dec' : 'remove'];
      const p = products[id];
      if (!p) return;
      let focusSel = null, msg = '';
      if (inc) {
        cart[id] = Math.min(cart[id] + 1, 99);
        focusSel = `[data-inc="${id}"]`;
        msg = `${p.name}: cantidad ${cart[id]}. Total ${formatBs(cartTotal())}.`;
      } else if (dec && cart[id] > 1) {
        cart[id] -= 1;
        focusSel = `[data-dec="${id}"]`;
        msg = `${p.name}: cantidad ${cart[id]}. Total ${formatBs(cartTotal())}.`;
      } else {
        delete cart[id];
        focusSel = '[data-inc]';
        msg = `${p.name} quitada del pedido.`;
      }
      persist();
      updateIndicators();
      renderCart(focusSel);
      announce(msg);
    });
  }

  if (orderForm) {
    orderForm.addEventListener('input', updateSendLink);
    orderForm.addEventListener('change', updateSendLink);
    orderForm.addEventListener('submit', (e) => e.preventDefault());
  }
  if (sendOrder) {
    sendOrder.addEventListener('click', (e) => {
      if (!itemCount()) { e.preventDefault(); return; }
      updateSendLink();
    });
  }
  if (clearOrder) {
    clearOrder.addEventListener('click', () => {
      cart = {};
      persist();
      updateIndicators();
      renderCart();
      announce('Pedido vaciado.');
      const b = orderEmpty && orderEmpty.querySelector('button');
      if (b) b.focus();
    });
  }

  updateIndicators();
  renderCart();
})();
