/**
 * ArcheryPro — Interactive Target & Loupe Engine (World Archery Compliant)
 */

document.addEventListener('DOMContentLoaded', () => {
  initTargetStudio();
});

function initTargetStudio() {
  const targetSvg = document.getElementById('liveTargetSvg');
  const ringsGroup = document.getElementById('targetRingsGroup');
  const analyticsLayer = document.getElementById('groupAnalyticsLayer');
  const arrowsLayer = document.getElementById('arrowsLayer');
  const targetSvgBox = document.getElementById('targetSvgBox');

  const loupe = document.getElementById('magnifierLoupe');
  const magContentGroup = document.getElementById('magContentGroup');
  const magRingsGroup = document.getElementById('magRingsGroup');
  const magArrowsGroup = document.getElementById('magArrowsGroup');
  const magScoreBadge = document.getElementById('magScoreBadge');

  const endTotalScore = document.getElementById('endTotalScore');
  const arrowPillsRow = document.getElementById('arrowPillsRow');
  const stpCoords = document.getElementById('stpCoords');
  const groupRadius = document.getElementById('groupRadius');
  const sightClicksText = document.getElementById('sightClicksText');

  const randomSeriesBtn = document.getElementById('randomSeriesBtn');
  const clearTargetBtn = document.getElementById('clearTargetBtn');

  const isEn = document.documentElement.lang === 'en';

  const state = {
    maxArrows: 6,
    radiusMm: 200, // WA 40cm single target face (outer radius 200mm)
    svgRadius: 180,
    arrows: [
      { x: 3.2, y: -2.1, score: 'X', distMm: 3.8 },
      { x: -6.4, y: 2.8, score: 'X', distMm: 7.0 },
      { x: 16.5, y: 12.2, score: '9', distMm: 20.5 }
    ]
  };

  // Official World Archery 10-zone target fractions (1..10 in 0.1 steps, X at 0.05)
  const rings = [
    { score: 1,   fraction: 1.00, color: '#FFFFFF', stroke: '#000000' },
    { score: 2,   fraction: 0.90, color: '#FFFFFF', stroke: '#000000' },
    { score: 3,   fraction: 0.80, color: '#1E293B', stroke: '#000000' },
    { score: 4,   fraction: 0.70, color: '#1E293B', stroke: '#000000' },
    { score: 5,   fraction: 0.60, color: '#00D2FF', stroke: '#000000' },
    { score: 6,   fraction: 0.50, color: '#00D2FF', stroke: '#000000' },
    { score: 7,   fraction: 0.40, color: '#FF3B30', stroke: '#000000' },
    { score: 8,   fraction: 0.30, color: '#FF3B30', stroke: '#000000' },
    { score: 9,   fraction: 0.20, color: '#FFCC00', stroke: '#B8860B' },
    { score: 10,  fraction: 0.10, color: '#FFCC00', stroke: '#B8860B' },
    { score: 'X', fraction: 0.05, color: '#F59E0B', stroke: '#B8860B' }
  ];

  function createRingsSvg() {
    const frag = document.createDocumentFragment();
    const maxR = state.svgRadius;

    for (let i = 0; i < rings.length; i++) {
      const ring = rings[i];
      const r = maxR * ring.fraction;

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', '200');
      circle.setAttribute('cy', '200');
      circle.setAttribute('r', r);
      circle.setAttribute('fill', ring.color);
      circle.setAttribute('stroke', ring.stroke);
      circle.setAttribute('stroke-width', '1');
      frag.appendChild(circle);
    }

    const crosshair = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    crosshair.setAttribute('d', 'M200 10 V390 M10 200 H390');
    crosshair.setAttribute('stroke', 'rgba(0,0,0,0.25)');
    crosshair.setAttribute('stroke-width', '1');
    crosshair.setAttribute('stroke-dasharray', '3 3');
    frag.appendChild(crosshair);

    return frag;
  }

  function renderRings() {
    ringsGroup.innerHTML = '';
    ringsGroup.appendChild(createRingsSvg());

    if (magRingsGroup) {
      magRingsGroup.innerHTML = '';
      magRingsGroup.appendChild(createRingsSvg());
    }
  }

  function calculateScore(dxMm, dyMm) {
    const distMm = Math.sqrt(dxMm * dxMm + dyMm * dyMm);
    const halfArrowMm = 2.75; // ~5.5mm carbon shaft line-cutter allowance
    const effectiveDistMm = Math.max(0, distMm - halfArrowMm);
    const ringWidthMm = state.radiusMm / 10; // 20mm per ring on WA 40cm
    const innerXR = ringWidthMm * 0.5;       // 10mm X-ring radius

    if (effectiveDistMm <= innerXR) return { score: 'X', distMm };
    if (effectiveDistMm <= ringWidthMm) return { score: '10', distMm };

    for (let pts = 9; pts >= 1; pts--) {
      const ringRadius = ringWidthMm * (11 - pts);
      if (effectiveDistMm <= ringRadius) {
        return { score: String(pts), distMm };
      }
    }
    return { score: 'M', distMm };
  }

  function pillClassForScore(sc) {
    if (sc === 'X' || sc === '10' || sc === '9') return 'arrow-pill gold';
    if (sc === '8' || sc === '7') return 'arrow-pill red';
    if (sc === '6' || sc === '5') return 'arrow-pill blue';
    return 'arrow-pill white';
  }

  function renderArrows() {
    arrowsLayer.innerHTML = '';
    analyticsLayer.innerHTML = '';
    if (magArrowsGroup) magArrowsGroup.innerHTML = '';

    const mmToSvg = state.svgRadius / state.radiusMm;

    state.arrows.forEach((arr) => {
      const cx = 200 + (arr.x * mmToSvg);
      const cy = 200 + (arr.y * mmToSvg);

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', cx);
      circle.setAttribute('cy', cy);
      circle.setAttribute('r', '4.5');
      circle.setAttribute('fill', '#0A0D14');
      circle.setAttribute('stroke', (arr.score === 'X' || arr.score === '10' || arr.score === '9') ? '#FFCC00' : '#00D2FF');
      circle.setAttribute('stroke-width', '2');

      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dot.setAttribute('cx', cx);
      dot.setAttribute('cy', cy);
      dot.setAttribute('r', '1.5');
      dot.setAttribute('fill', '#FFF');

      arrowsLayer.appendChild(circle);
      arrowsLayer.appendChild(dot);

      if (magArrowsGroup) {
        magArrowsGroup.appendChild(circle.cloneNode(true));
        magArrowsGroup.appendChild(dot.cloneNode(true));
      }
    });

    if (state.arrows.length > 0) {
      let sumX = 0, sumY = 0;
      state.arrows.forEach(a => { sumX += a.x; sumY += a.y; });
      const meanX = sumX / state.arrows.length;
      const meanY = sumY / state.arrows.length;

      let maxR = 0;
      state.arrows.forEach(a => {
        const d = Math.sqrt((a.x - meanX) ** 2 + (a.y - meanY) ** 2);
        if (d > maxR) maxR = d;
      });

      const stpSvgX = 200 + (meanX * mmToSvg);
      const stpSvgY = 200 + (meanY * mmToSvg);
      const radiusSvg = Math.max(maxR * mmToSvg, 6);

      const groupCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      groupCircle.setAttribute('cx', stpSvgX);
      groupCircle.setAttribute('cy', stpSvgY);
      groupCircle.setAttribute('r', radiusSvg);
      groupCircle.setAttribute('fill', 'rgba(0, 210, 255, 0.12)');
      groupCircle.setAttribute('stroke', '#00D2FF');
      groupCircle.setAttribute('stroke-width', '1.5');
      groupCircle.setAttribute('stroke-dasharray', '4 2');
      analyticsLayer.appendChild(groupCircle);

      const cross = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      const l1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l1.setAttribute('x1', stpSvgX - 8); l1.setAttribute('y1', stpSvgY);
      l1.setAttribute('x2', stpSvgX + 8); l1.setAttribute('y2', stpSvgY);
      l1.setAttribute('stroke', '#FFCC00'); l1.setAttribute('stroke-width', '2');

      const l2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l2.setAttribute('x1', stpSvgX); l2.setAttribute('y1', stpSvgY - 8);
      l2.setAttribute('x2', stpSvgX); l2.setAttribute('y2', stpSvgY + 8);
      l2.setAttribute('stroke', '#FFCC00'); l2.setAttribute('stroke-width', '2');

      cross.appendChild(l1);
      cross.appendChild(l2);
      analyticsLayer.appendChild(cross);

      stpCoords.textContent = `${meanX >= 0 ? '+' : ''}${meanX.toFixed(1)} ${isEn ? 'mm' : 'мм'}, ${meanY >= 0 ? '+' : ''}${meanY.toFixed(1)} ${isEn ? 'mm' : 'мм'}`;
      groupRadius.textContent = `${maxR.toFixed(1)} ${isEn ? 'mm' : 'мм'}`;

      // Archery "chase the arrow" sight rule: ~4.24mm shift per 0.2mm sight click at 18m (0.85m extension)
      const mmPerClickAt18m = 4.24;
      const xClicks = (Math.abs(meanX) / mmPerClickAt18m).toFixed(1);
      const yClicks = (Math.abs(meanY) / mmPerClickAt18m).toFixed(1);
      const xDir = meanX >= 0 ? (isEn ? '→ Right' : '→ Вправо') : (isEn ? '← Left' : '← Влево');
      const yDir = meanY >= 0 ? (isEn ? '↓ Down' : '↓ Вниз') : (isEn ? '↑ Up' : '↑ Вверх');
      const clickWord = isEn ? 'clicks' : 'кл.';
      sightClicksText.textContent = `${xDir} ${xClicks} ${clickWord} • ${yDir} ${yClicks} ${clickWord} (${isEn ? 'for 18m' : 'на 18м'})`;
    } else {
      stpCoords.textContent = isEn ? '0.0 mm, 0.0 mm' : '0.0 мм, 0.0 мм';
      groupRadius.textContent = isEn ? '0.0 mm' : '0.0 мм';
      sightClicksText.textContent = isEn ? 'Tap to plot arrows' : 'Нажмите на мишень для отметки';
    }

    updateHud();
  }

  function updateHud() {
    let total = 0;
    state.arrows.forEach(a => {
      total += a.score === 'X' ? 10 : (parseInt(a.score, 10) || 0);
    });

    const maxPts = state.arrows.length > 3 ? 60 : 30;
    endTotalScore.innerHTML = `${total}<span>/${maxPts}</span>`;

    arrowPillsRow.innerHTML = '';
    for (let i = 0; i < state.maxArrows; i++) {
      const span = document.createElement('span');
      if (i < state.arrows.length) {
        const sc = state.arrows[i].score;
        span.textContent = sc;
        span.className = pillClassForScore(sc);
      } else {
        span.textContent = '—';
        span.className = 'arrow-pill empty';
      }
      arrowPillsRow.appendChild(span);
    }
  }

  targetSvgBox.addEventListener('pointerdown', (e) => {
    const rect = targetSvg.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    if (clickX < 0 || clickX > rect.width || clickY < 0 || clickY > rect.height) return;

    const svgX = (clickX / rect.width) * 400;
    const svgY = (clickY / rect.height) * 400;

    const mmToSvg = state.svgRadius / state.radiusMm;
    const dxMm = (svgX - 200) / mmToSvg;
    const dyMm = (svgY - 200) / mmToSvg;

    const result = calculateScore(dxMm, dyMm);

    if (state.arrows.length >= state.maxArrows) {
      state.arrows = [];
    }

    state.arrows.push({
      x: dxMm,
      y: dyMm,
      score: result.score,
      distMm: result.distMm
    });

    renderArrows();
  });

  const LOUPE_ZOOM = 2.5;

  targetSvgBox.addEventListener('pointermove', (e) => {
    const rect = targetSvg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (x < 0 || x > rect.width || y < 0 || y > rect.height) {
      loupe.style.display = 'none';
      return;
    }

    loupe.style.display = 'block';
    loupe.style.left = `${x}px`;
    loupe.style.top = `${y - 48}px`;

    const svgX = (x / rect.width) * 400;
    const svgY = (y / rect.height) * 400;

    const mmToSvg = state.svgRadius / state.radiusMm;
    const dxMm = (svgX - 200) / mmToSvg;
    const dyMm = (svgY - 200) / mmToSvg;
    const res = calculateScore(dxMm, dyMm);
    magScoreBadge.textContent = res.score;

    if (magContentGroup) {
      magContentGroup.setAttribute('transform', `translate(80, 80) scale(${LOUPE_ZOOM}) translate(${-svgX}, ${-svgY})`);
    }
  });

  targetSvgBox.addEventListener('pointerleave', () => {
    loupe.style.display = 'none';
  });

  if (randomSeriesBtn) {
    randomSeriesBtn.addEventListener('click', () => {
      const generated = [];
      for (let i = 0; i < 3; i++) {
        const x = (Math.random() - 0.5) * 32;
        const y = (Math.random() - 0.5) * 32;
        const res = calculateScore(x, y);
        generated.push({ x, y, score: res.score, distMm: res.distMm });
      }
      state.arrows = generated;
      renderArrows();
    });
  }

  if (clearTargetBtn) {
    clearTargetBtn.addEventListener('click', () => {
      state.arrows = [];
      renderArrows();
    });
  }

  renderRings();
  renderArrows();
}
