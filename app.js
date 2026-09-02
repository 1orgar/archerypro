/**
 * ArcheryPro — Interactive Target & Loupe Engine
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
    radiusMm: 200, // 40cm target face (radius 200mm)
    svgRadius: 180,
    arrows: [
      { x: 3.2, y: -2.1, score: 'X', distMm: 3.8 },
      { x: -6.4, y: 2.8, score: '10', distMm: 7.0 },
      { x: 10.5, y: 8.2, score: '9', distMm: 13.3 }
    ]
  };

  const rings = [
    { score: 1,  color: '#FFFFFF', stroke: '#000000' },
    { score: 2,  color: '#FFFFFF', stroke: '#000000' },
    { score: 3,  color: '#1E293B', stroke: '#000000' },
    { score: 4,  color: '#1E293B', stroke: '#000000' },
    { score: 5,  color: '#00D2FF', stroke: '#000000' },
    { score: 6,  color: '#00D2FF', stroke: '#000000' },
    { score: 7,  color: '#FF3B30', stroke: '#000000' },
    { score: 8,  color: '#FF3B30', stroke: '#000000' },
    { score: 9,  color: '#FFCC00', stroke: '#B8860B' },
    { score: 10, color: '#FFCC00', stroke: '#B8860B' },
    { score: 'X', color: '#F59E0B', stroke: '#B8860B', isInnerX: true }
  ];

  function createRingsSvg() {
    const frag = document.createDocumentFragment();
    const numRings = rings.length;
    const maxR = state.svgRadius;

    for (let i = 0; i < numRings; i++) {
      const ring = rings[i];
      let r = maxR * ((numRings - i) / numRings);
      if (ring.isInnerX) {
        r = (maxR / numRings) * 0.5;
      }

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
    const ringWidthMm = state.radiusMm / (rings.length - 1);
    const innerXR = ringWidthMm * 0.5;

    if (distMm <= innerXR) return { score: 'X', distMm };
    if (distMm <= ringWidthMm) return { score: '10', distMm };

    const ringIndex = Math.floor(distMm / ringWidthMm);
    const points = 10 - ringIndex;

    if (points >= 1) {
      return { score: String(points), distMm };
    } else {
      return { score: 'M', distMm };
    }
  }

  function renderArrows() {
    arrowsLayer.innerHTML = '';
    analyticsLayer.innerHTML = '';
    if (magArrowsGroup) magArrowsGroup.innerHTML = '';

    const mmToSvg = state.svgRadius / state.radiusMm;

    state.arrows.forEach((arr) => {
      const cx = 200 + (arr.x * mmToSvg);
      const cy = 200 + (arr.y * mmToSvg);

      // Arrow on main target
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', cx);
      circle.setAttribute('cy', cy);
      circle.setAttribute('r', '4.5');
      circle.setAttribute('fill', '#0A0D14');
      circle.setAttribute('stroke', arr.score === 'X' || arr.score === '10' ? '#FFCC00' : '#FF3B30');
      circle.setAttribute('stroke-width', '2');

      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dot.setAttribute('cx', cx);
      dot.setAttribute('cy', cy);
      dot.setAttribute('r', '1.5');
      dot.setAttribute('fill', '#FFF');

      arrowsLayer.appendChild(circle);
      arrowsLayer.appendChild(dot);

      // Mirror arrow in magnifier
      if (magArrowsGroup) {
        const magCircle = circle.cloneNode(true);
        const magDot = dot.cloneNode(true);
        magArrowsGroup.appendChild(magCircle);
        magArrowsGroup.appendChild(magDot);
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

      const ellipse = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
      ellipse.setAttribute('cx', stpSvgX);
      ellipse.setAttribute('cy', stpSvgY);
      ellipse.setAttribute('rx', radiusSvg * 1.2);
      ellipse.setAttribute('ry', radiusSvg * 0.9);
      ellipse.setAttribute('fill', 'rgba(0, 210, 255, 0.12)');
      ellipse.setAttribute('stroke', '#00D2FF');
      ellipse.setAttribute('stroke-width', '1.5');
      ellipse.setAttribute('stroke-dasharray', '4 2');
      analyticsLayer.appendChild(ellipse);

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

      const xClicks = (Math.abs(meanX) / 2.5).toFixed(1);
      const yClicks = (Math.abs(meanY) / 2.5).toFixed(1);
      const xDir = meanX > 0 ? (isEn ? '← Left' : '← Влево') : (isEn ? '→ Right' : '→ Вправо');
      const yDir = meanY > 0 ? (isEn ? '↑ Up' : '↑ Вверх') : (isEn ? '↓ Down' : '↓ Вниз');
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
        if (sc === 'X' || sc === '10') span.className = 'arrow-pill gold';
        else if (sc === '9' || sc === '8') span.className = 'arrow-pill red';
        else if (sc === '7' || sc === '6') span.className = 'arrow-pill blue';
        else span.className = 'arrow-pill white';
      } else {
        span.textContent = '—';
        span.className = 'arrow-pill empty';
      }
      arrowPillsRow.appendChild(span);
    }
  }

  // Pointer Interaction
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

  // Loupe Follow with exact mathematical alignment (ZOOM = 2.5)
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
      // Loupe center is (80, 80). Map (svgX, svgY) from 400x400 space directly to (80, 80)
      magContentGroup.setAttribute('transform', `translate(80, 80) scale(${LOUPE_ZOOM}) translate(${-svgX}, ${-svgY})`);
    }
  });

  targetSvgBox.addEventListener('pointerleave', () => {
    loupe.style.display = 'none';
  });

  if (randomSeriesBtn) {
    randomSeriesBtn.addEventListener('click', () => {
      state.arrows = [
        { x: (Math.random() - 0.5) * 8, y: (Math.random() - 0.5) * 8, score: 'X', distMm: 3.5 },
        { x: (Math.random() - 0.5) * 12, y: (Math.random() - 0.5) * 12, score: '10', distMm: 6.2 },
        { x: (Math.random() - 0.5) * 18, y: (Math.random() - 0.5) * 18, score: '9', distMm: 11.0 }
      ];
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
