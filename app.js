/**
 * ArcheryPro Flagship Interactive Web Studio
 * 100% Vanilla JS — WA Vector Target 2.0, 200Hz SCATT Oscilloscope,
 * WA Referee Whistle Traffic Light & Parabolic 10–90m Sight Ballistics.
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeroParallax();
  initScreenShowcase();
  initTargetStudio();
  initScattLab();
  initLineTimer();
  initSightBallistics();
});

const IS_EN = document.documentElement.lang === 'en';

/* ==========================================================================
   1. Hero 3D Hardware Parallax
   ========================================================================== */
function initHeroParallax() {
  const wrap = document.querySelector('.hero-stage-wrap');
  const stage = document.querySelector('.hero-stage');
  if (!wrap || !stage) return;

  wrap.addEventListener('pointermove', (e) => {
    if (window.innerWidth < 980) return;
    const rect = wrap.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    stage.style.transform = `rotateY(${(nx * 3.4).toFixed(2)}deg) rotateX(${(-ny * 2.4).toFixed(2)}deg)`;
  });

  wrap.addEventListener('pointerleave', () => {
    stage.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

/* ==========================================================================
   2. Interactive Real Simulator Screen Showcase (iPhone + Apple Watch)
   ========================================================================== */
function initScreenShowcase() {
  const tabs = document.querySelectorAll('.showcase-tab');
  const phoneImg = document.getElementById('showcasePhoneImg');
  const watchImg = document.getElementById('showcaseWatchImg');
  const tagEl = document.getElementById('showcaseTag');
  const titleEl = document.getElementById('showcaseTitle');
  const descEl = document.getElementById('showcaseDesc');
  const listEl = document.getElementById('showcaseBullets');

  if (!tabs.length || !phoneImg || !watchImg) return;

  const loc = IS_EN ? 'en' : 'ru';
  const base = `../assets/screens/${loc}`;

  const data = {
    loupe: {
      phone: `${base}/iphone-loupe.jpg`,
      watch: `${base}/watch-loupe.jpg`,
      tag: IS_EN ? 'VECTOR CANVAS & 2.8X LOUPE' : 'ВЕКТОРНЫЙ КАНВАС И ЛУПА 2.8X',
      title: IS_EN ? 'Sub-Millimeter Plotting Without Finger Occlusion' : 'Субмиллиметровая точность без перекрытия пальцем',
      desc: IS_EN
        ? 'Edge-aware 2.8x optical magnifier displays your exact scaled carbon shaft diameter and neighboring impacts, automatically detecting line-cutters on WA 122/80/60/40cm, Vegas, and Field faces.'
        : 'Анти-клип лупа 2.8x показывает реальный диаметр вашего древка и соседние стрелы внутри сетки прицела, автоматически фиксируя спорные габариты на всех официальных мишенях WA, Vegas и Field.',
      bullets: IS_EN
        ? [
            'Drag-reposition any arrow, Pinch-to-Zoom up to 4.5x & KDE Thermal Heatmaps',
            'On-device Computer Vision detects arrow holes directly from a target photo',
            'Ergonomic 45°-offset loupe & Digital Crown / Double Tap scoring on Apple Watch'
          ]
        : [
            'Перетаскивание любой поставленной стрелы, зум 4.5x и тепловая карта KDE Heatmap',
            'Распознавание пробоин по фотографии мишени (Computer Vision) прямо на устройстве',
            'Лупа со смещением 45°, ввод колесиком Digital Crown и жестом Double Tap на часах'
          ]
    },
    scatt: {
      phone: `${base}/iphone-scatt.jpg`,
      watch: `${base}/watch-scatt.jpg`,
      tag: IS_EN ? '200HZ WATCH IMU & CLASSIFICATIONS' : '200 ГЦ БИОМЕХАНИКА И РАЗРЯДЫ ЕВСК',
      title: IS_EN ? 'On-Wrist SCATT Aim Trace & Official WA Pins' : 'Наручный SCATT-трек мушки и авторасчёт разрядов ЕВСК',
      desc: IS_EN
        ? 'High-frequency 200Hz CoreMotion capture reconstructs your sight-pin trajectory in MOA 1.2s before release, diagnoses release faults, and evaluates WA Target Awards on every qualification round.'
        : 'Захват CoreMotion 200 Гц строит виртуальный трек мушки в угловых минутах (MOA) за 1.2 с до выпуска, ставит диагноз ошибки выпуска и автоматически присваивает выполненный разряд (от III до МСМК).',
      bullets: IS_EN
        ? [
            'Full multi-distance WA 720, FITA 1440 (90/70/50/30m), WA 18m/25m & Vegas 300 rounds',
            'Automated tags: Clean Release, Lateral Pluck, Bow-Arm Drop & Overheld tremor',
            'Printable official A4 World Archery PDF Scorecard with athlete & judge signatures'
          ]
        : [
            'Многодистанционные раунды WA 720, FITA 1440 (90/70/50/30м), WA 18м/25м и Vegas 300',
            'Автодиагностика: Чистый выпуск, Рывок тетивы, Провал упора и Передержка на кликере',
            'Генерация печатной зачётной карточки World Archery (A4 PDF) с подписями спортсмена и судьи'
          ]
    },
    hrv: {
      phone: `${base}/iphone-diary.jpg`,
      watch: `${base}/watch-rings.jpg`,
      tag: IS_EN ? 'APPLE HEALTH & CNS READINESS' : 'APPLE HEALTH И ГОТОВНОСТЬ ЦНС',
      title: IS_EN ? 'HRV Readiness & Cardiac Deceleration Analytics' : 'Индекс готовности по ВСР (HRV) и пульс десяток',
      desc: IS_EN
        ? 'Before you step onto the line, ArcheryPro analyzes Heart Rate Variability (SDNN) and Resting HR to gauge central nervous system readiness—and tracks heart-rate deceleration on every release.'
        : 'Перед выходом на рубеж приложение оценивает готовность центральной нервной системы по вариабельности пульса (ВСР / SDNN) и пульсу покоя, а в серии замеряет кардио-децелерацию перед выпуском.',
      bullets: IS_EN
        ? [
            'Identifies your personal Optimal 10-Ring Heart Rate Zone in bpm',
            'Physics-based Archery calorie model scaled to your bow draw weight (lbs)',
            'Pedometer walking lockout prevents phantom shots while pulling arrows'
          ]
        : [
            'Определяет вашу индивидуальную пульсовую зону попаданий в десятку (уд/мин)',
            'Физический расчёт расхода калорий с учётом реального фунтажа лука (lbs)',
            'Умная блокировка шагомера отсекает ложные выстрелы при походе к щиту и вынимании стрел'
          ]
    },
    duel: {
      phone: `${base}/iphone-duel.jpg`,
      watch: `${base}/watch-timer.jpg`,
      tag: IS_EN ? 'OLYMPIC DUELS & WA LINE TIMER' : 'СПАРРИНГИ И СВЕТОФОР РУБЕЖА',
      title: IS_EN ? 'Train Under Real Olympic Set-System Pressure' : 'Олимпийские дуэли «Ghost Duel» и светофор со свистками',
      desc: IS_EN
        ? 'Simulate 1-on-1 elimination matches against Masters-grade virtual opponents or your own historical ghost, synchronized with an official World Archery acoustic whistle timer and 0.1Hz breathing pacer.'
        : 'Стреляйте сетовые финалы (0–6) и блочные матчи (150 очков) против виртуального МСМК или собственного «призрака» под официальный стрелковый таймер WA с судейскими свистками.',
      bullets: IS_EN
        ? [
            '1-arrow millimeter Shoot-off tie-breakers following World Archery Book 3 rules',
            'Full-screen AB/CD traffic light (10s prep, 20s/30s/120s/240s) + synthesized whistles',
            '40-second haptic 0.1Hz breathing metronome (4s inhale / 6s exhale) between ends'
          ]
        : [
            'Перестрелка Shoot-off одной стрелой с замером расстояния до центра в миллиметрах',
            'Полноэкранный светофор линий AB/CD (10с подготовка, 20/30/120/240с) со свистками судьи',
            'Тактильный дыхательный метроном 0.1 Гц (4с вдох / 6с выдох) на часах для сброса ЧСС'
          ]
    },
    tuning: {
      phone: `${base}/iphone-tuning.jpg`,
      watch: `${base}/watch-stability.jpg`,
      tag: IS_EN ? 'BOW PASSPORT & ROGUE SHAFTS' : 'ПАСПОРТ ЛУКА И СТРЕЛЫ #1..#12',
      title: IS_EN ? 'Spot Bent or Damaged Arrows Statistically' : 'Автоматический отлов «кривых» стрел в комплекте',
      desc: IS_EN
        ? 'Log precise bow geometry—brace height, upper/lower tiller, nocking point, plunger tension, FOC %, and string wear—while per-shaft #1..#12 analytics isolate rogue arrows flying outside your main group.'
        : 'Храните геометрию настройки каждого лука (база, верхний/нижний тиллер, высота гнезда, плунжер, FOC %, ресурс тетивы), а статистика по номерам #1..#12 сама укажет на отрывную стрелу с битым хвостовиком.',
      bullets: IS_EN
        ? [
            'Flags outlier shafts exceeding 2.0σ from quiver MPI centroid',
            'Live 3D Bow Cant inclinometer (°) & tremor stability ring on Apple Watch',
            'Tracks total arrow mileage per bow and string for timely maintenance'
          ]
        : [
            'Выявляет стрелы с систематическим уводом > 2.0σ от центра кучности комплекта',
            'Живой 3D-уровень завала лука (Cant °) и кольцо стабильности удержания на часах',
            'Счётчик настрела каждой тетивы и комплекта стрел для своевременного ТО'
          ]
    },
    ballistics: {
      phone: `${base}/iphone-ballistics.jpg`,
      watch: `${base}/watch-crown.jpg`,
      tag: IS_EN ? 'PARABOLIC SIGHT TAPES 10–90M' : 'ВНЕШНЯЯ БАЛЛИСТИКА 10–90 М',
      title: IS_EN ? 'Full Sight Tape & String-Walking from Just 2 Marks' : 'Лента прицела 10–90 м всего по двум пристрелкам',
      desc: IS_EN
        ? 'Enter two anchor sight marks (e.g. 18m and 70m) alongside arrow mass, diameter, and sight extension—our parabolic aerodynamic-drag solver computes every distance mark and Barebow crawl.'
        : 'Введите всего две проверенные пристрелки (например, 18 м и 70 м), массу и калибр стрелы — параболический солвер с учётом аэродинамического торможения рассчитает всю шкалу прицела и перехваты Barebow.',
      bullets: IS_EN
        ? [
            'Computes arrow FOC %, estimated launch velocity (fps) & kinetic energy (J)',
            'Exact sight-click adjustments calibrated to your sight extension & screw pitch',
            'Dedicated Barebow String-Walking crawl table in millimeters & tab stitches'
          ]
        : [
            'Расчёт баланса FOC %, начальной скорости вылета (fps) и кинетической энергии (Дж)',
            'Точные подсказки поправок в кликах под ваш вынос прицела и шаг микровинта',
            'Таблица перехватов тетивы (String-Walking) в миллиметрах и стежках напалечника'
          ]
    }
  };

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.tab;
      const item = data[key];
      if (!item) return;

      tabs.forEach((t) => t.classList.remove('active'));
      btn.classList.add('active');

      const phoneCard = phoneImg.parentElement;
      const watchCard = watchImg.parentElement;
      phoneCard.classList.add('screen-fade');
      watchCard.classList.add('screen-fade');

      setTimeout(() => {
        phoneImg.src = item.phone;
        watchImg.src = item.watch;
        tagEl.textContent = item.tag;
        titleEl.textContent = item.title;
        descEl.textContent = item.desc;
        listEl.innerHTML = item.bullets.map((b) => `<li>${b}</li>`).join('');
        phoneCard.classList.remove('screen-fade');
        watchCard.classList.remove('screen-fade');
      }, 160);
    });
  });
}

/* ==========================================================================
   3. Interactive World Archery Vector Target Studio 2.0
   ========================================================================== */
function initTargetStudio() {
  const targetSvg = document.getElementById('liveTargetSvg');
  const ringsGroup = document.getElementById('targetRingsGroup');
  const heatmapLayer = document.getElementById('heatmapLayer');
  const analyticsLayer = document.getElementById('groupAnalyticsLayer');
  const arrowsLayer = document.getElementById('arrowsLayer');
  const targetSvgBox = document.getElementById('targetSvgBox');

  if (!targetSvg || !ringsGroup || !targetSvgBox) return;

  const loupe = document.getElementById('magnifierLoupe');
  const magContentGroup = document.getElementById('magContentGroup');
  const magRingsGroup = document.getElementById('magRingsGroup');
  const magArrowsGroup = document.getElementById('magArrowsGroup');
  const magScoreBadge = document.getElementById('magScoreBadge');

  const endTotalScore = document.getElementById('endTotalScore');
  const rankBadge = document.getElementById('liveRankBadge');
  const arrowPillsRow = document.getElementById('arrowPillsRow');
  const stpCoords = document.getElementById('stpCoords');
  const groupRadius = document.getElementById('groupRadius');
  const sightClicksText = document.getElementById('sightClicksText');

  const randomSeriesBtn = document.getElementById('randomSeriesBtn');
  const clearTargetBtn = document.getElementById('clearTargetBtn');
  const faceBtns = document.querySelectorAll('[data-face]');
  const divBtns = document.querySelectorAll('[data-division]');
  const heatmapBtn = document.getElementById('toggleHeatmapBtn');

  const state = {
    face: 'wa40',         // 'wa40' | 'wa122' | 'field'
    division: 'recurve',  // 'recurve' | 'compound'
    showHeatmap: true,
    maxArrows: 6,
    radiusMm: 200,
    distanceM: 18,
    svgRadius: 182,
    arrows: [
      { x: 2.8, y: -2.1 },
      { x: -6.2, y: 2.9 },
      { x: 11.4, y: 6.4 },
      { x: 4.5, y: 3.1 }
    ]
  };

  function getRingsSpec() {
    if (state.face === 'field') {
      return [
        { score: 1, fraction: 1.00, color: '#161B26', stroke: '#CBD5E1' },
        { score: 2, fraction: 0.80, color: '#161B26', stroke: '#CBD5E1' },
        { score: 3, fraction: 0.60, color: '#161B26', stroke: '#CBD5E1' },
        { score: 4, fraction: 0.40, color: '#161B26', stroke: '#FFD60A' },
        { score: 5, fraction: 0.20, color: '#FFD60A', stroke: '#92400E' },
        { score: 6, fraction: 0.10, color: '#F59E0B', stroke: '#78350F' }
      ];
    }
    return [
      { score: 1,   fraction: 1.00, color: '#F8FAFC', stroke: '#0F172A' },
      { score: 2,   fraction: 0.90, color: '#F8FAFC', stroke: '#0F172A' },
      { score: 3,   fraction: 0.80, color: '#151B28', stroke: '#475569' },
      { score: 4,   fraction: 0.70, color: '#151B28', stroke: '#000000' },
      { score: 5,   fraction: 0.60, color: '#00C7F2', stroke: '#082F49' },
      { score: 6,   fraction: 0.50, color: '#00C7F2', stroke: '#082F49' },
      { score: 7,   fraction: 0.40, color: '#FF375F', stroke: '#4C0519' },
      { score: 8,   fraction: 0.30, color: '#FF375F', stroke: '#4C0519' },
      { score: 9,   fraction: 0.20, color: '#FFD60A', stroke: '#92400E' },
      { score: 10,  fraction: 0.10, color: '#FFD60A', stroke: '#92400E' },
      { score: 'X', fraction: 0.05, color: '#F59E0B', stroke: '#78350F' }
    ];
  }

  function createRingsSvg() {
    const frag = document.createDocumentFragment();
    const specs = getRingsSpec();
    const maxR = state.svgRadius;

    specs.forEach((ring) => {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', '200');
      circle.setAttribute('cy', '200');
      circle.setAttribute('r', (maxR * ring.fraction).toFixed(2));
      circle.setAttribute('fill', ring.color);
      circle.setAttribute('stroke', ring.stroke);
      circle.setAttribute('stroke-width', ring.score === 'X' ? '0.9' : '1.1');
      if (state.division === 'compound' && state.face === 'wa40' && ring.score === 10) {
        circle.setAttribute('stroke-dasharray', '2 2');
        circle.setAttribute('stroke-opacity', '0.45');
      }
      frag.appendChild(circle);
    });

    const cross = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    cross.setAttribute('d', 'M195 200 H205 M200 195 V205');
    cross.setAttribute('stroke', 'rgba(0,0,0,0.65)');
    cross.setAttribute('stroke-width', '1.1');
    frag.appendChild(cross);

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

  function evaluateArrow(dxMm, dyMm) {
    const distMm = Math.sqrt(dxMm * dxMm + dyMm * dyMm);
    const halfShaftMm = 2.75; // 5.5mm carbon shaft radius
    const effMm = Math.max(0, distMm - halfShaftMm);
    let lineCutter = false;

    if (state.face === 'field') {
      const zoneW = state.radiusMm / 5;
      const inner6 = zoneW * 0.5;
      const boundaries = [inner6, zoneW, zoneW * 2, zoneW * 3, zoneW * 4, zoneW * 5];
      boundaries.forEach((b) => {
        if (Math.abs(distMm - b) <= halfShaftMm) lineCutter = true;
      });
      if (effMm <= inner6) return { score: '6', numeric: 6, distMm, lineCutter };
      for (let pts = 5; pts >= 1; pts--) {
        if (effMm <= zoneW * (6 - pts)) return { score: String(pts), numeric: pts, distMm, lineCutter };
      }
      return { score: 'M', numeric: 0, distMm, lineCutter: false };
    }

    const ringW = state.radiusMm / 10;
    const innerX = ringW * 0.5;
    for (let k = 1; k <= 10; k++) {
      if (Math.abs(distMm - ringW * k) <= halfShaftMm) lineCutter = true;
    }
    if (Math.abs(distMm - innerX) <= halfShaftMm) lineCutter = true;

    // WA Indoor Compound rule: 10 is ONLY the inner 0.05 X-ring!
    if (state.division === 'compound' && state.face === 'wa40') {
      if (effMm <= innerX) return { score: '10', numeric: 10, distMm, lineCutter };
      if (effMm <= ringW * 2) return { score: '9', numeric: 9, distMm, lineCutter };
      for (let pts = 8; pts >= 1; pts--) {
        if (effMm <= ringW * (11 - pts)) return { score: String(pts), numeric: pts, distMm, lineCutter };
      }
      return { score: 'M', numeric: 0, distMm, lineCutter: false };
    }

    if (effMm <= innerX) return { score: 'X', numeric: 10, distMm, lineCutter };
    if (effMm <= ringW) return { score: '10', numeric: 10, distMm, lineCutter };
    for (let pts = 9; pts >= 1; pts--) {
      if (effMm <= ringW * (11 - pts)) return { score: String(pts), numeric: pts, distMm, lineCutter };
    }
    return { score: 'M', numeric: 0, distMm, lineCutter: false };
  }

  function pillClass(sc) {
    if (sc === 'X' || sc === '10' || sc === '9' || sc === '6' || sc === '5') return 'arrow-pill gold';
    if (sc === '8' || sc === '7') return 'arrow-pill red';
    if (sc === '6b' || sc === '5b') return 'arrow-pill blue';
    if (state.face !== 'field' && (sc === '6' || sc === '5')) return 'arrow-pill blue';
    if (sc === '4' || sc === '3') return 'arrow-pill black';
    return 'arrow-pill white';
  }

  function computeClassification(avg) {
    if (state.face === 'field') {
      if (avg >= 5.5) return IS_EN ? 'WA Field Gold' : 'МСМК (Поле)';
      if (avg >= 5.0) return IS_EN ? 'WA Field Master' : 'МС (Поле)';
      return IS_EN ? 'Field Class I' : 'КМС / I разр.';
    }
    if (state.face === 'wa122') {
      // 70m Recurve 720 scale (678+ MSMK, 645+ MS, 610+ KMS)
      const proj720 = avg * 72;
      if (proj720 >= 676) return IS_EN ? `WA 675+ Pin (${Math.round(proj720)})` : `МСМК (~${Math.round(proj720)}/720)`;
      if (proj720 >= 642) return IS_EN ? `WA 650 Pin (${Math.round(proj720)})` : `МС (~${Math.round(proj720)}/720)`;
      if (proj720 >= 605) return IS_EN ? `WA 600 Pin (${Math.round(proj720)})` : `КМС (~${Math.round(proj720)}/720)`;
      return IS_EN ? `1st Class (${Math.round(proj720)})` : `I разряд (~${Math.round(proj720)})`;
    }
    // 18m Indoor 600 scale (586+ MSMK, 572+ MS, 555+ KMS)
    const proj600 = avg * 60;
    if (proj600 >= 585) return IS_EN ? `Elite 585+ (${Math.round(proj600)}/600)` : `МСМК (~${Math.round(proj600)}/600)`;
    if (proj600 >= 570) return IS_EN ? `Master (${Math.round(proj600)}/600)` : `МС (~${Math.round(proj600)}/600)`;
    if (proj600 >= 550) return IS_EN ? `Candidate (${Math.round(proj600)}/600)` : `КМС (~${Math.round(proj600)}/600)`;
    return IS_EN ? `Class I (${Math.round(proj600)}/600)` : `I разряд (~${Math.round(proj600)}/600)`;
  }

  function renderArrows() {
    arrowsLayer.innerHTML = '';
    analyticsLayer.innerHTML = '';
    if (heatmapLayer) heatmapLayer.innerHTML = '';
    if (magArrowsGroup) magArrowsGroup.innerHTML = '';

    const mmToSvg = state.svgRadius / state.radiusMm;
    const shaftSvgR = Math.max(3.6, 2.75 * mmToSvg);

    const evaluated = state.arrows.map((a, idx) => {
      const ev = evaluateArrow(a.x, a.y);
      return { ...a, ...ev, num: idx + 1 };
    });

    // Optional KDE Thermal Heatmap blobs
    if (state.showHeatmap && heatmapLayer && evaluated.length > 0) {
      evaluated.forEach((arr) => {
        const cx = 200 + arr.x * mmToSvg;
        const cy = 200 + arr.y * mmToSvg;
        const blob = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        blob.setAttribute('cx', cx.toFixed(1));
        blob.setAttribute('cy', cy.toFixed(1));
        blob.setAttribute('r', '26');
        blob.setAttribute('fill', 'url(#kdeHeatGrad)');
        blob.setAttribute('opacity', '0.68');
        heatmapLayer.appendChild(blob);
      });
    }

    evaluated.forEach((arr) => {
      const cx = 200 + arr.x * mmToSvg;
      const cy = 200 + arr.y * mmToSvg;

      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', cx.toFixed(2));
      circle.setAttribute('cy', cy.toFixed(2));
      circle.setAttribute('r', shaftSvgR.toFixed(2));
      circle.setAttribute('fill', '#070A12');
      circle.setAttribute('stroke', arr.lineCutter ? '#30D158' : '#FFFFFF');
      circle.setAttribute('stroke-width', '1.8');
      g.appendChild(circle);

      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('x', cx.toFixed(2));
      label.setAttribute('y', (cy + 2.4).toFixed(2));
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('fill', '#FFD60A');
      label.setAttribute('font-size', '6.8');
      label.setAttribute('font-weight', '800');
      label.setAttribute('font-family', 'JetBrains Mono, monospace');
      label.textContent = String(arr.num);
      g.appendChild(label);

      arrowsLayer.appendChild(g);
      if (magArrowsGroup) {
        magArrowsGroup.appendChild(g.cloneNode(true));
      }
    });

    if (evaluated.length > 0) {
      let sumX = 0, sumY = 0, totalScore = 0;
      evaluated.forEach((a) => {
        sumX += a.x;
        sumY += a.y;
        totalScore += a.numeric;
      });
      const meanX = sumX / evaluated.length;
      const meanY = sumY / evaluated.length;

      const dists = evaluated.map((a) => Math.hypot(a.x - meanX, a.y - meanY)).sort((a, b) => a - b);
      const r95 = dists[dists.length - 1] || 0;

      const stpSvgX = 200 + meanX * mmToSvg;
      const stpSvgY = 200 + meanY * mmToSvg;
      const radiusSvg = Math.max(r95 * mmToSvg, 7);

      const groupCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      groupCircle.setAttribute('cx', stpSvgX.toFixed(1));
      groupCircle.setAttribute('cy', stpSvgY.toFixed(1));
      groupCircle.setAttribute('r', radiusSvg.toFixed(1));
      groupCircle.setAttribute('fill', 'rgba(0, 210, 255, 0.11)');
      groupCircle.setAttribute('stroke', '#00D2FF');
      groupCircle.setAttribute('stroke-width', '1.6');
      groupCircle.setAttribute('stroke-dasharray', '4 3');
      analyticsLayer.appendChild(groupCircle);

      const cross = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      cross.setAttribute('d', `M${stpSvgX - 8} ${stpSvgY} H${stpSvgX + 8} M${stpSvgX} ${stpSvgY - 8} V${stpSvgY + 8}`);
      cross.setAttribute('stroke', '#00D2FF');
      cross.setAttribute('stroke-width', '2.2');
      analyticsLayer.appendChild(cross);

      const unit = IS_EN ? 'mm' : 'мм';
      stpCoords.textContent = `${meanX >= 0 ? '+' : ''}${meanX.toFixed(1)} ${unit}, ${meanY >= 0 ? '+' : ''}${meanY.toFixed(1)} ${unit}`;
      groupRadius.textContent = `${r95.toFixed(1)} ${unit}`;

      // Sight clicks scaled by distance (0.85m sight extension, 0.2mm/click)
      const mmPerClick = (0.2 * state.distanceM) / 0.85;
      const xClicks = (Math.abs(meanX) / mmPerClick).toFixed(1);
      const yClicks = (Math.abs(meanY) / mmPerClick).toFixed(1);
      const xDir = meanX >= 0 ? (IS_EN ? '→ Right' : '→ Вправо') : (IS_EN ? '← Left' : '← Влево');
      const yDir = meanY >= 0 ? (IS_EN ? '↓ Down' : '↓ Вниз') : (IS_EN ? '↑ Up' : '↑ Вверх');
      const cw = IS_EN ? 'cl.' : 'кл.';
      sightClicksText.textContent = `${xDir} ${xClicks} ${cw} • ${yDir} ${yClicks} ${cw} (${state.distanceM}${IS_EN ? 'm' : 'м'})`;

      const maxPerArrow = state.face === 'field' ? 6 : 10;
      endTotalScore.innerHTML = `${totalScore}<span>/${evaluated.length * maxPerArrow}</span>`;
      if (rankBadge) {
        rankBadge.textContent = computeClassification(totalScore / evaluated.length);
      }
    } else {
      stpCoords.textContent = IS_EN ? '0.0 mm, 0.0 mm' : '0.0 мм, 0.0 мм';
      groupRadius.textContent = IS_EN ? '0.0 mm' : '0.0 мм';
      sightClicksText.textContent = IS_EN ? 'Tap target to plot arrows' : 'Коснитесь мишени для отметки стрелы';
      endTotalScore.innerHTML = `0<span>/${state.face === 'field' ? 36 : 60}</span>`;
      if (rankBadge) rankBadge.textContent = '—';
    }

    arrowPillsRow.innerHTML = '';
    for (let i = 0; i < state.maxArrows; i++) {
      const span = document.createElement('span');
      if (i < evaluated.length) {
        const sc = evaluated[i].score;
        span.className = state.face !== 'field' && (sc === '6' || sc === '5') ? 'arrow-pill blue' : pillClass(sc);
        span.innerHTML = `${sc}<small>#${i + 1}</small>`;
      } else {
        span.className = 'arrow-pill empty';
        span.innerHTML = `—<small>#${i + 1}</small>`;
      }
      arrowPillsRow.appendChild(span);
    }
  }

  function updateLoupe(clientX, clientY) {
    const rect = targetSvg.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    if (x < 0 || x > rect.width || y < 0 || y > rect.height) {
      loupe.style.display = 'none';
      return;
    }

    loupe.style.display = 'block';
    // Anti-clip offset: shift down/sideways near top border
    const offsetY = y < 86 ? 58 : -58;
    const clampedX = Math.max(50, Math.min(rect.width - 50, x));
    loupe.style.left = `${clampedX}px`;
    loupe.style.top = `${y + offsetY}px`;

    const svgX = (x / rect.width) * 400;
    const svgY = (y / rect.height) * 400;
    const mmToSvg = state.svgRadius / state.radiusMm;
    const dxMm = (svgX - 200) / mmToSvg;
    const dyMm = (svgY - 200) / mmToSvg;
    const ev = evaluateArrow(dxMm, dyMm);

    const lineTag = ev.lineCutter ? (IS_EN ? ' • LINE' : ' • ГАБАРИТ') : '';
    magScoreBadge.textContent = `${ev.score}${lineTag}`;
    magScoreBadge.style.background = ev.lineCutter ? '#30D158' : '#FFD60A';

    if (magContentGroup) {
      magContentGroup.setAttribute('transform', `translate(80, 80) scale(2.8) translate(${-svgX}, ${-svgY})`);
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

    if (state.arrows.length >= state.maxArrows) state.arrows = [];
    state.arrows.push({ x: dxMm, y: dyMm });
    renderArrows();
    updateLoupe(e.clientX, e.clientY);
  });

  targetSvgBox.addEventListener('pointermove', (e) => updateLoupe(e.clientX, e.clientY));
  targetSvgBox.addEventListener('pointerleave', () => { loupe.style.display = 'none'; });

  faceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      faceBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const prevR = state.radiusMm;
      state.face = btn.dataset.face;
      if (state.face === 'wa122') {
        state.radiusMm = 610;
        state.distanceM = 70;
      } else if (state.face === 'field') {
        state.radiusMm = 200;
        state.distanceM = 30;
      } else {
        state.radiusMm = 200;
        state.distanceM = 18;
      }
      const scale = state.radiusMm / prevR;
      state.arrows = state.arrows.map((a) => ({ x: a.x * scale, y: a.y * scale }));
      renderRings();
      renderArrows();
    });
  });

  divBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      divBtns.forEach((b) => b.classList.remove('active-gold'));
      btn.classList.add('active-gold');
      state.division = btn.dataset.division;
      renderRings();
      renderArrows();
    });
  });

  if (heatmapBtn) {
    heatmapBtn.addEventListener('click', () => {
      state.showHeatmap = !state.showHeatmap;
      heatmapBtn.classList.toggle('active-fire', state.showHeatmap);
      renderArrows();
    });
  }

  if (randomSeriesBtn) {
    randomSeriesBtn.addEventListener('click', () => {
      state.arrows = [];
      const spread = state.radiusMm * 0.11;
      for (let i = 0; i < 6; i++) {
        const u1 = Math.max(1e-4, Math.random());
        const u2 = Math.random();
        const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
        const z1 = Math.sqrt(-2.0 * Math.log(u1)) * Math.sin(2.0 * Math.PI * u2);
        state.arrows.push({ x: z0 * spread, y: z1 * spread });
      }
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

/* ==========================================================================
   4. Interactive 200Hz Apple Watch SCATT-lite Biomechanics Oscilloscope
   ========================================================================== */
function initScattLab() {
  const canvas = document.getElementById('scattCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const profileBtns = document.querySelectorAll('[data-scatt]');
  const replayBtn = document.getElementById('replayScattBtn');

  const diagBanner = document.getElementById('scattDiagBanner');
  const diagText = document.getElementById('scattDiagText');
  const diagScore = document.getElementById('scattDiagScore');
  const holdMoaEl = document.getElementById('scattHoldMoa');
  const holdTimeEl = document.getElementById('scattHoldTime');
  const hrDropEl = document.getElementById('scattHrDrop');
  const cantValEl = document.getElementById('scattCantVal');
  const cantBubble = document.getElementById('scattCantBubble');
  const swayBar = document.getElementById('scattSwayBar');
  const tremorBar = document.getElementById('scattTremorBar');

  const profiles = {
    clean: {
      diag: IS_EN ? '✓ Clean Back-Tension Release' : '✓ Чистый выпуск спиной (Эталон)',
      score: 'X • 10.9',
      color: '#30D158',
      bg: 'rgba(48, 209, 88, 0.13)',
      moa: '1.3 MOA',
      holdTime: IS_EN ? '4.8 s (Optimal)' : '4.8 с (Оптимум)',
      hr: '79 → 71 bpm (-8)',
      cantDeg: +0.4,
      swayPct: 22,
      tremorPct: 14,
      genPoint: (t) => {
        // t in [0..1]: 0..0.35 approach, 0.35..0.82 hold, 0.82..1.0 follow-through
        if (t < 0.35) {
          const u = 1 - t / 0.35;
          return { x: -4.2 * u + Math.sin(t * 18) * 0.45, y: -5.5 * u + Math.cos(t * 14) * 0.4, phase: 0 };
        }
        if (t < 0.84) {
          const s = (t - 0.35) / 0.49;
          const r = 0.58 * (1 - 0.35 * s);
          return {
            x: Math.sin(s * 17) * r + Math.cos(s * 31) * 0.18,
            y: Math.cos(s * 15) * r + Math.sin(s * 27) * 0.18,
            phase: 1
          };
        }
        const f = (t - 0.84) / 0.16;
        return { x: 0.12 - f * 0.4, y: 0.1 + f * 0.85, phase: 2 };
      }
    },
    pluck: {
      diag: IS_EN ? '⚡ Lateral String Pluck Detected' : '⚡ Боковой срыв тетивы пальцами (Pluck)',
      score: '8 • 3:00',
      color: '#FF9F0A',
      bg: 'rgba(255, 159, 10, 0.15)',
      moa: '4.8 MOA',
      holdTime: IS_EN ? '3.1 s (Rushed)' : '3.1 с (Продергивание)',
      hr: '92 → 91 bpm (-1)',
      cantDeg: +2.9,
      swayPct: 48,
      tremorPct: 42,
      genPoint: (t) => {
        if (t < 0.32) {
          const u = 1 - t / 0.32;
          return { x: -3.5 * u, y: 4.8 * u + Math.sin(t * 20) * 0.6, phase: 0 };
        }
        if (t < 0.78) {
          const s = (t - 0.32) / 0.46;
          return {
            x: Math.sin(s * 14) * 1.15 + s * 0.9,
            y: Math.cos(s * 12) * 0.95 - s * 0.3,
            phase: 1
          };
        }
        const f = (t - 0.78) / 0.22;
        return { x: 1.0 + f * 5.6, y: -0.2 + Math.sin(f * 8) * 0.9, phase: 2 };
      }
    },
    overheld: {
      diag: IS_EN ? '⚠ Overheld > 9s & Bow-Arm Collapse' : '⚠ Передержка 9.4 с и провал левого плеча',
      score: '7 • 7:00',
      color: '#FF375F',
      bg: 'rgba(255, 55, 95, 0.15)',
      moa: '6.4 MOA',
      holdTime: IS_EN ? '9.4 s (Fatigue!)' : '9.4 с (Тремор!)',
      hr: '98 → 104 bpm (+6)',
      cantDeg: -3.8,
      swayPct: 68,
      tremorPct: 89,
      genPoint: (t) => {
        if (t < 0.25) {
          const u = 1 - t / 0.25;
          return { x: 3.8 * u, y: -4.6 * u, phase: 0 };
        }
        if (t < 0.82) {
          const s = (t - 0.25) / 0.57;
          const tremor = (0.4 + s * 1.45);
          return {
            x: -s * 1.5 + Math.sin(s * 54) * tremor * 0.65,
            y: s * 2.2 + Math.cos(s * 48) * tremor * 0.65,
            phase: 1
          };
        }
        const f = (t - 0.82) / 0.18;
        return { x: -1.6 - f * 3.1, y: 2.3 + f * 4.2, phase: 2 };
      }
    }
  };

  let currentKey = 'clean';
  let animFrame = null;
  let progress = 0;
  const TOTAL_SAMPLES = 220;
  let cachedPoints = [];

  function buildPoints(key) {
    const p = profiles[key];
    cachedPoints = [];
    for (let i = 0; i <= TOTAL_SAMPLES; i++) {
      cachedPoints.push(p.genPoint(i / TOTAL_SAMPLES));
    }
  }

  function updateSidebar(key) {
    const p = profiles[key];
    diagBanner.style.background = p.bg;
    diagBanner.style.borderColor = p.color;
    diagText.style.color = p.color;
    diagText.textContent = p.diag;
    diagScore.textContent = p.score;
    holdMoaEl.textContent = p.moa;
    holdTimeEl.textContent = p.holdTime;
    hrDropEl.textContent = p.hr;
    cantValEl.textContent = `${p.cantDeg >= 0 ? '+' : ''}${p.cantDeg.toFixed(1)}°`;
    const pct = Math.max(8, Math.min(92, 50 + (p.cantDeg / 6) * 44));
    cantBubble.style.left = `${pct}%`;
    cantBubble.style.background = Math.abs(p.cantDeg) < 1.5 ? '#30D158' : '#FF375F';
    swayBar.style.width = `${p.swayPct}%`;
    tremorBar.style.width = `${p.tremorPct}%`;
  }

  function drawFrame(maxIdx) {
    const dpr = window.devicePixelRatio || 1;
    const size = 340;
    if (canvas.width !== size * dpr) {
      canvas.width = size * dpr;
      canvas.height = size * dpr;
    }
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;
    const moaPx = 21; // 1 MOA = 21px

    // Subtle bullseye background rings
    const ringDefs = [
      { r: moaPx * 6, fill: 'rgba(0, 210, 255, 0.05)', stroke: 'rgba(0, 210, 255, 0.22)' },
      { r: moaPx * 4, fill: 'rgba(255, 55, 95, 0.07)', stroke: 'rgba(255, 55, 95, 0.28)' },
      { r: moaPx * 2, fill: 'rgba(255, 214, 10, 0.10)', stroke: 'rgba(255, 214, 10, 0.40)' },
      { r: moaPx * 1, fill: 'rgba(255, 214, 10, 0.18)', stroke: 'rgba(255, 214, 10, 0.65)' }
    ];
    ringDefs.forEach((rd) => {
      ctx.beginPath();
      ctx.arc(cx, cy, rd.r, 0, Math.PI * 2);
      ctx.fillStyle = rd.fill;
      ctx.fill();
      ctx.strokeStyle = rd.stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // Crosshair
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, 14); ctx.lineTo(cx, size - 14);
    ctx.moveTo(14, cy); ctx.lineTo(size - 14, cy);
    ctx.stroke();
    ctx.setLineDash([]);

    // MOA labels
    ctx.fillStyle = 'rgba(148, 163, 184, 0.65)';
    ctx.font = '600 10px JetBrains Mono, monospace';
    ctx.fillText('2 MOA', cx + moaPx * 2 + 4, cy - 4);
    ctx.fillText('4 MOA', cx + moaPx * 4 + 4, cy - 4);

    // Draw 3-phase 200Hz trace
    const colors = ['#00D2FF', '#FFD60A', '#FF375F'];
    let releasePt = null;

    for (let i = 1; i <= maxIdx && i < cachedPoints.length; i++) {
      const p0 = cachedPoints[i - 1];
      const p1 = cachedPoints[i];
      if (p0.phase === 1 && p1.phase === 2) {
        releasePt = p0;
      }
      ctx.beginPath();
      ctx.moveTo(cx + p0.x * moaPx, cy + p0.y * moaPx);
      ctx.lineTo(cx + p1.x * moaPx, cy + p1.y * moaPx);
      ctx.strokeStyle = colors[p1.phase];
      ctx.lineWidth = p1.phase === 1 ? 2.6 : 2.0;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // Current pin head or release impact point
    const head = cachedPoints[Math.min(maxIdx, cachedPoints.length - 1)];
    if (head) {
      ctx.beginPath();
      ctx.arc(cx + head.x * moaPx, cy + head.y * moaPx, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = colors[head.phase];
      ctx.fill();
    }

    if (releasePt) {
      const rx = cx + releasePt.x * moaPx;
      const ry = cy + releasePt.y * moaPx;
      ctx.beginPath();
      ctx.arc(rx, ry, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#30D158';
      ctx.stroke();
    }

    ctx.restore();
  }

  function startReplay(key) {
    currentKey = key;
    buildPoints(key);
    updateSidebar(key);
    if (animFrame) cancelAnimationFrame(animFrame);
    progress = 0;

    function tick() {
      progress += 3;
      drawFrame(progress);
      if (progress < TOTAL_SAMPLES) {
        animFrame = requestAnimationFrame(tick);
      }
    }
    tick();
  }

  profileBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      profileBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      startReplay(btn.dataset.scatt);
    });
  });

  if (replayBtn) {
    replayBtn.addEventListener('click', () => startReplay(currentKey));
  }

  startReplay('clean');
}

/* ==========================================================================
   5. Interactive WA Shooting Line Timer with Synthesized Referee Whistles
   ========================================================================== */
function initLineTimer() {
  const digitsEl = document.getElementById('waTimerDigits');
  const phaseEl = document.getElementById('waTimerPhase');
  const lineEl = document.getElementById('waTimerLine');
  const lampRed = document.getElementById('lampRed');
  const lampYellow = document.getElementById('lampYellow');
  const lampGreen = document.getElementById('lampGreen');
  const startBtn = document.getElementById('waTimerStartBtn');
  const stopBtn = document.getElementById('waTimerStopBtn');
  const presetBtns = document.querySelectorAll('[data-timer-preset]');

  if (!digitsEl || !startBtn) return;

  let audioCtx = null;
  let intervalId = null;
  let shootDuration = 120;
  let phase = 'idle'; // 'prep' | 'shoot' | 'stop'
  let remaining = 120;
  let lineABCD = 'AB';

  function playWhistles(count) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      for (let i = 0; i < count; i++) {
        const start = audioCtx.currentTime + i * 0.34;
        const dur = count === 3 && i === 2 ? 0.42 : 0.22;

        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const lfo = audioCtx.createOscillator();
        const lfoGain = audioCtx.createGain();
        const master = audioCtx.createGain();

        osc1.type = 'sine';
        osc2.type = 'triangle';
        osc1.frequency.setValueAtTime(2840, start);
        osc2.frequency.setValueAtTime(3110, start);

        // Fox-40 / Acme pea trill modulation
        lfo.frequency.setValueAtTime(38, start);
        lfoGain.gain.setValueAtTime(110, start);
        lfo.connect(lfoGain);
        lfoGain.connect(osc1.frequency);

        master.gain.setValueAtTime(0.001, start);
        master.gain.exponentialRampToValueAtTime(0.14, start + 0.025);
        master.gain.setValueAtTime(0.13, start + dur - 0.04);
        master.gain.exponentialRampToValueAtTime(0.0001, start + dur);

        osc1.connect(master);
        osc2.connect(master);
        master.connect(audioCtx.destination);

        osc1.start(start);
        osc2.start(start);
        lfo.start(start);
        osc1.stop(start + dur);
        osc2.stop(start + dur);
        lfo.stop(start + dur);
      }
    } catch (_) {
      // Ignore audio errors if blocked
    }
  }

  function setLamps(color) {
    lampRed.classList.toggle('on', color === 'red');
    lampYellow.classList.toggle('on', color === 'yellow');
    lampGreen.classList.toggle('on', color === 'green');
    digitsEl.style.color = color === 'red' ? '#FF3B30' : (color === 'yellow' ? '#FFD60A' : '#30D158');
  }

  function renderTimer() {
    digitsEl.textContent = String(remaining);
    lineEl.textContent = `${IS_EN ? 'LINE' : 'ЛИНИЯ'} ${lineABCD}`;
    if (phase === 'prep') {
      setLamps('red');
      phaseEl.textContent = IS_EN ? 'PREP (2 WHISTLES)' : 'ПОДГОТОВКА (2 СВИСТКА)';
    } else if (phase === 'shoot') {
      const warnThreshold = shootDuration <= 30 ? 10 : 30;
      if (remaining <= warnThreshold) {
        setLamps('yellow');
        phaseEl.textContent = IS_EN ? 'WARNING ZONE' : 'ЖЁЛТАЯ ЗОНА';
      } else {
        setLamps('green');
        phaseEl.textContent = IS_EN ? 'SHOOTING (1 WHISTLE)' : 'СТРЕЛЬБА (1 СВИСТОК)';
      }
    } else {
      setLamps('red');
      phaseEl.textContent = IS_EN ? 'READY • TAP START' : 'ГОТОВ • НАЖМИТЕ СТАРТ';
    }
  }

  function stopCycle(withWhistle) {
    if (intervalId) clearInterval(intervalId);
    intervalId = null;
    phase = 'idle';
    remaining = shootDuration;
    if (withWhistle) playWhistles(3);
    renderTimer();
  }

  startBtn.addEventListener('click', () => {
    if (intervalId) clearInterval(intervalId);
    // Fast-demo 5s prep so visitors hear 2 whistles immediately and see transition to green 1 whistle!
    phase = 'prep';
    remaining = 5;
    playWhistles(2);
    renderTimer();

    intervalId = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        if (phase === 'prep') {
          phase = 'shoot';
          remaining = shootDuration;
          playWhistles(1);
        } else {
          lineABCD = lineABCD === 'AB' ? 'CD' : 'AB';
          stopCycle(true);
          return;
        }
      }
      renderTimer();
    }, 1000);
  });

  if (stopBtn) {
    stopBtn.addEventListener('click', () => stopCycle(false));
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      presetBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      shootDuration = parseInt(btn.dataset.timerPreset, 10) || 120;
      stopCycle(false);
    });
  });

  renderTimer();
}

/* ==========================================================================
   6. Interactive Parabolic Sight Tape 10–90m Solver
   ========================================================================== */
function initSightBallistics() {
  const m18Input = document.getElementById('sliderMark18');
  const m70Input = document.getElementById('sliderMark70');
  const m18Val = document.getElementById('valMark18');
  const m70Val = document.getElementById('valMark70');
  const svg = document.getElementById('sightCurveSvg');
  const strip = document.getElementById('sightMarksStrip');

  if (!m18Input || !m70Input || !svg || !strip) return;

  function solveAndRender() {
    const y18 = parseFloat(m18Input.value);
    const y70 = Math.max(y18 + 1.2, parseFloat(m70Input.value));
    m18Val.textContent = y18.toFixed(2);
    m70Val.textContent = y70.toFixed(2);

    // Parabolic aerodynamic-drag model: M(d) = a + b*d + c*d^2 anchored at 18m & 70m with drag curvature c
    const c = 0.00048;
    const b = ((y70 - y18) - c * (70 * 70 - 18 * 18)) / (70 - 18);
    const a = y18 - b * 18 - c * 18 * 18;
    const markAt = (d) => Math.max(0.1, a + b * d + c * d * d);

    const distances = [18, 30, 50, 60, 70, 90];
    strip.innerHTML = distances.map((d) => `
      <div class="sight-cell">
        <div class="dist">${d}${IS_EN ? 'm' : 'м'}</div>
        <div class="mark">${markAt(d).toFixed(2)}</div>
      </div>
    `).join('');

    // Plot SVG curve 10..90m in 360x120 viewBox
    const minM = markAt(10);
    const maxM = markAt(90);
    const span = Math.max(0.5, maxM - minM);
    const toX = (d) => 22 + ((d - 10) / 80) * 316;
    const toY = (m) => 18 + ((m - minM) / span) * 86;

    let pathD = '';
    for (let d = 10; d <= 90; d += 2) {
      const px = toX(d).toFixed(1);
      const py = toY(markAt(d)).toFixed(1);
      pathD += (d === 10 ? `M${px} ${py}` : ` L${px} ${py}`);
    }

    const dotsHtml = distances.map((d) => {
      const px = toX(d).toFixed(1);
      const py = toY(markAt(d)).toFixed(1);
      const isAnchor = d === 18 || d === 70;
      return `
        <circle cx="${px}" cy="${py}" r="${isAnchor ? 4.5 : 3}" fill="${isAnchor ? '#FFD60A' : '#00D2FF'}" stroke="#05070C" stroke-width="1.5"/>
      `;
    }).join('');

    svg.innerHTML = `
      <defs>
        <linearGradient id="sightLineGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#00D2FF"/>
          <stop offset="65%" stop-color="#FFD60A"/>
          <stop offset="100%" stop-color="#FF375F"/>
        </linearGradient>
      </defs>
      <line x1="22" y1="104" x2="338" y2="104" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
      <line x1="22" y1="60" x2="338" y2="60" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3" stroke-width="1"/>
      <path d="${pathD}" fill="none" stroke="url(#sightLineGrad)" stroke-width="3" stroke-linecap="round"/>
      ${dotsHtml}
    `;
  }

  m18Input.addEventListener('input', solveAndRender);
  m70Input.addEventListener('input', solveAndRender);
  solveAndRender();
}
