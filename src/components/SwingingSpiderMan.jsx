import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

/**
 * Clamp helper that guards against NaN/Infinity.
 */
const clamp = (val, min, max) => {
  if (!Number.isFinite(val)) return min;
  return Math.max(min, Math.min(max, val));
};

const lerp = (a, b, t) => a + (b - a) * t;

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * Build real document-space perch waypoints along cards and sections
 * from the Hero all the way down to the Footer.
 */
function collectWaypoints(isCompact) {
  const scrollX = window.scrollX || 0;
  const scrollY = window.scrollY || 0;
  const docW = document.documentElement.clientWidth || window.innerWidth;
  const padX = isCompact ? 50 : 72;

  const toDoc = (rect, xRatio, yOffset = 0) => ({
    x: clamp(rect.left + scrollX + rect.width * xRatio, padX, docW - padX),
    y: Math.max(76, rect.top + scrollY + yOffset),
  });

  const list = [];

  const pushEl = (selector, opts = {}) => {
    const el = document.querySelector(selector);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return;
    const pt = toDoc(rect, opts.xRatio ?? 0.85, opts.yOffset ?? 0);
    list.push({
      id: opts.id || selector,
      ...pt,
      // Optional alternate corner on the same card for mouse-dodge hops
      altX: clamp(
        rect.left + scrollX + rect.width * (opts.altXRatio ?? (opts.xRatio > 0.5 ? 0.16 : 0.84)),
        padX,
        docW - padX
      ),
      face: opts.face ?? (opts.xRatio > 0.5 ? -1 : 1),
      preferWeb: opts.preferWeb ?? false,
    });
  };

  // Hero — perch near top-right area of hero section, clear of title text
  const hero = document.querySelector('#greeting');
  if (hero) {
    const r = hero.getBoundingClientRect();
    const img = hero.querySelector('img');
    const ir = img?.getBoundingClientRect();
    if (ir && ir.width > 120) {
      list.push({
        id: 'hero-right',
        x: clamp(ir.left + scrollX + ir.width * 0.86, padX, docW - padX),
        y: Math.max(92, ir.top + scrollY + ir.height * 0.2),
        altX: clamp(ir.left + scrollX + ir.width * 0.18, padX, docW - padX),
        face: -1,
        preferWeb: true,
      });
    } else {
      list.push({
        id: 'hero-fallback',
        x: clamp(r.right + scrollX - 96, padX, docW - padX),
        y: r.top + scrollY + 135,
        altX: clamp(r.right + scrollX - 180, padX, docW - padX),
        face: -1,
        preferWeb: true,
      });
    }
  }

  // What I Do / Skills architecture card
  pushEl('#skills .df-card', { id: 'skills-card', xRatio: 0.2, altXRatio: 0.82, face: 1, preferWeb: true });

  // Proficiency emblem card
  pushEl('#proficiency .df-card', { id: 'proficiency-card', xRatio: 0.8, altXRatio: 0.2, face: -1, preferWeb: true });

  // Education cards (HIT & JNV)
  const eduCards = document.querySelectorAll('#education article');
  eduCards.forEach((card, idx) => {
    const rect = card.getBoundingClientRect();
    if (rect.width < 20) return;
    const xRatio = idx % 2 === 0 ? 0.88 : 0.78;
    const altXRatio = idx % 2 === 0 ? 0.22 : 0.9;
    list.push({
      id: `edu-${idx}`,
      ...toDoc(rect, xRatio, 0),
      altX: clamp(rect.left + scrollX + rect.width * altXRatio, padX, docW - padX),
      face: -1,
      preferWeb: idx === 0,
    });
  });

  // Experience cards (CodeAlpha & Independent Builds)
  const expCards = document.querySelectorAll('#experience article');
  expCards.forEach((card, idx) => {
    const rect = card.getBoundingClientRect();
    if (rect.width < 20) return;
    const xRatio = idx % 2 === 0 ? 0.22 : 0.8;
    const altXRatio = idx % 2 === 0 ? 0.8 : 0.2;
    list.push({
      id: `exp-${idx}`,
      ...toDoc(rect, xRatio, 0),
      altX: clamp(rect.left + scrollX + rect.width * altXRatio, padX, docW - padX),
      face: idx % 2 === 0 ? 1 : -1,
      preferWeb: true,
    });
  });

  // Big Projects cards (hops left → right across all visible cards)
  const projectCards = document.querySelectorAll('#projects article');
  projectCards.forEach((card, idx) => {
    const rect = card.getBoundingClientRect();
    if (rect.width < 20) return;
    const onRight = idx % 2 === 1;
    list.push({
      id: `proj-${idx}`,
      ...toDoc(rect, onRight ? 0.82 : 0.18, 0),
      altX: clamp(rect.left + scrollX + rect.width * (onRight ? 0.2 : 0.82), padX, docW - padX),
      face: onRight ? -1 : 1,
      preferWeb: idx > 0 && idx % 2 === 0,
    });
  });

  // Contact section (perches safely beside/right of profile picture so face stays clear!)
  const contact = document.querySelector('#contact');
  if (contact) {
    const r = contact.getBoundingClientRect();
    list.push({
      id: 'contact',
      x: clamp(r.right + scrollX - (isCompact ? 62 : 120), padX, docW - padX),
      y: r.top + scrollY + (isCompact ? 10 : 72),
      altX: clamp(r.left + scrollX + r.width * 0.56, padX, docW - padX),
      face: -1,
      preferWeb: true,
    });
  }

  // Footer perch (all the way at the bottom of the page)
  const footer = document.querySelector('footer');
  if (footer) {
    const r = footer.getBoundingClientRect();
    list.push({
      id: 'footer',
      x: clamp(r.left + scrollX + r.width * (isCompact ? 0.78 : 0.84), padX, docW - padX),
      y: r.top + scrollY + 2,
      altX: clamp(r.left + scrollX + r.width * 0.22, padX, docW - padX),
      face: -1,
      preferWeb: true,
    });
  }

  // Sort strictly top-to-bottom for deterministic scroll selection
  list.sort((a, b) => a.y - b.y);
  return list;
}

/**
 * Detailed articulated Spider-Man SVG rig inspired by the classic red-and-black
 * Ditko/Spectacular suit reference: crisp crimson web-grid, black side & leg panels,
 * comic white rim highlights, angled black-rimmed white lenses, and chest spider emblem.
 * Supports smooth switching between crouched perch pose and dynamic airborne swing pose.
 */
function DetailedSpiderManSvg({ idPrefix, poseRef, headRef, torsoRef, eyeLRef, eyeRRef, shootArmRef, frontArmRef, backLegRef, frontLegRef, senseRef }) {
  return (
    <svg
      viewBox="0 0 180 185"
      fill="none"
      className="w-full h-full overflow-visible drop-shadow-[0_14px_24px_rgba(0,0,0,0.78)]"
    >
      <defs>
        {/* Crisp black web-grid pattern applied across red suit sections */}
        <pattern
          id={`${idPrefix}-web`}
          width="11"
          height="11"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 5.5 Q5.5 7 11 5.5 M5.5 0 Q7 5.5 5.5 11"
            stroke="#0b0c10"
            strokeWidth="0.95"
            fill="none"
            opacity="0.72"
          />
        </pattern>
        <pattern
          id={`${idPrefix}-web-tight`}
          width="8.5"
          height="8.5"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 4.25 Q4.25 5.4 8.5 4.25 M4.25 0 Q5.4 4.25 4.25 8.5"
            stroke="#0b0c10"
            strokeWidth="0.85"
            fill="none"
            opacity="0.76"
          />
        </pattern>
      </defs>

      {/* Main pose container */}
      <g ref={poseRef}>
        {/* Back leg (tucked low black thigh + webbed crimson boot) */}
        <g ref={backLegRef} style={{ transformOrigin: '78px 102px' }}>
          {/* Black thigh */}
          <path
            d="M78 96 C54 100 32 108 32 120 C32 131 54 134 74 130"
            fill="#0d0f14"
            stroke="#050608"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Comic white rim highlight along upper back thigh */}
          <path
            d="M66 99 C48 103 36 109 35 116"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Red webbed calf + boot */}
          <path
            d="M36 118 C39 131 44 146 42 154 L59 158 C64 150 61 134 56 122 Z"
            fill="#dc141c"
            stroke="#050608"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M36 118 C39 131 44 146 42 154 L59 158 C64 150 61 134 56 122 Z"
            fill={`url(#${idPrefix}-web-tight)`}
          />
          {/* Foot planted */}
          <path
            d="M40 151 C49 151 64 153 68 159 C60 162 42 161 38 156 Z"
            fill="#dc141c"
            stroke="#050608"
            strokeWidth="2"
          />
          <path
            d="M44 151 L48 159 M53 152 L56 160 M60 154 L63 159"
            stroke="#0b0c10"
            strokeWidth="0.9"
          />
        </g>

        {/* Front leg (high crouched black knee + bold webbed crimson boot matching reference!) */}
        <g ref={frontLegRef} style={{ transformOrigin: '104px 98px' }}>
          {/* Black raised thigh */}
          <path
            d="M96 92 C118 76 146 72 153 84 C159 95 144 114 118 118 C104 119 96 108 96 92 Z"
            fill="#0d0f14"
            stroke="#050608"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Crisp comic white highlight on outer knee ridge */}
          <path
            d="M110 83 C127 75 143 75 149 82"
            stroke="#ffffff"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Red webbed shin & boot reaching card edge */}
          <path
            d="M148 87 C144 112 132 138 118 154 L99 156 C106 135 120 112 126 94 Z"
            fill="#e50914"
            stroke="#050608"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M148 87 C144 112 132 138 118 154 L99 156 C106 135 120 112 126 94 Z"
            fill={`url(#${idPrefix}-web)`}
          />
          {/* White rim highlight on calf */}
          <path
            d="M145 96 C141 115 132 133 121 147"
            stroke="#ffffff"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Front boot foot */}
          <path
            d="M95 153 C101 146 116 148 122 155 C120 161 100 161 92 159 Z"
            fill="#dc141c"
            stroke="#050608"
            strokeWidth="2.1"
          />
          <path
            d="M100 151 L104 159 M109 150 L112 159 M116 152 L118 158"
            stroke="#0b0c10"
            strokeWidth="0.9"
          />
        </g>

        {/* Torso group (breathes & leans dynamically) */}
        <g ref={torsoRef} style={{ transformOrigin: '92px 104px' }}>
          {/* Black side/oblique suit torso shell */}
          <path
            d="M66 56 C78 48 106 49 116 58 L112 104 C102 110 78 109 68 102 Z"
            fill="#0d0f14"
            stroke="#050608"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Iconic crimson chest chevron */}
          <path
            d="M69 54 C82 48 102 49 112 56 L104 82 C98 92 84 93 78 82 Z"
            fill="#e50914"
            stroke="#050608"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M69 54 C82 48 102 49 112 56 L104 82 C98 92 84 93 78 82 Z"
            fill={`url(#${idPrefix}-web-tight)`}
          />
          {/* Crimson belt band */}
          <path
            d="M72 95 C83 102 99 102 110 95 L108 104 C98 110 81 109 71 102 Z"
            fill="#dc141c"
            stroke="#050608"
            strokeWidth="1.8"
          />
          <path
            d="M72 95 C83 102 99 102 110 95 L108 104 C98 110 81 109 71 102 Z"
            fill={`url(#${idPrefix}-web-tight)`}
          />
          {/* Detailed chest spider emblem matching reference */}
          <g transform="translate(88 71) rotate(-4)">
            <ellipse cx="0" cy="-3.5" rx="2.3" ry="2.7" fill="#08090c" />
            <ellipse cx="0" cy="2.6" rx="3.4" ry="4.4" fill="#08090c" />
            <path
              d="M-2.2 -3.5 L-7.5 -6.8 L-9.2 -11 M2.2 -3.5 L7.5 -6.8 L9.2 -11
                 M-2.5 -1.4 L-8.6 -2.4 L-11 -6.2 M2.5 -1.4 L8.6 -2.4 L11 -6.2
                 M-2.8 1.5 L-8.4 3.6 L-10.2 8.8 M2.8 1.5 L8.4 3.6 L10.2 8.8
                 M-2.3 4.2 L-5.8 7.8 L-6.8 12.2 M2.3 4.2 L5.8 7.8 L6.8 12.2"
              stroke="#08090c"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>

          {/* White rim highlight on shoulder crest */}
          <path
            d="M95 50 C105 51 112 55 117 61"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Shooting arm (crouched arm reaching card edge OR extended shooting web up!) */}
          <g ref={shootArmRef} style={{ transformOrigin: '69px 61px' }}>
            {/* Black inner bicep + red outer shoulder sleeve */}
            <path
              d="M68 55 C55 58 49 74 52 94 L62 96 C62 80 65 70 73 65 Z"
              fill="#0d0f14"
              stroke="#050608"
              strokeWidth="2"
            />
            <path
              d="M68 54 C57 57 52 67 51 80 L61 81 C63 72 67 65 74 62 Z"
              fill="#e50914"
              stroke="#050608"
              strokeWidth="1.8"
            />
            <path
              d="M68 54 C57 57 52 67 51 80 L61 81 C63 72 67 65 74 62 Z"
              fill={`url(#${idPrefix}-web-tight)`}
            />
            {/* Forearm & hand (webbed crimson) */}
            <path
              d="M52 90 C50 112 54 134 60 152 L71 151 C67 132 63 111 63 92 Z"
              fill="#dc141c"
              stroke="#050608"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path
              d="M52 90 C50 112 54 134 60 152 L71 151 C67 132 63 111 63 92 Z"
              fill={`url(#${idPrefix}-web-tight)`}
            />
            {/* White rim highlight on outer arm */}
            <path
              d="M54 96 C52 114 55 130 59 144"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Hand/fingers gripping */}
            <path
              d="M58 148 L72 148 L76 157 L66 158 L57 156 Z"
              fill="#e50914"
              stroke="#050608"
              strokeWidth="1.9"
            />
          </g>

          {/* Front/right arm (dominant draped forearm matching reference image!) */}
          <g ref={frontArmRef} style={{ transformOrigin: '108px 60px' }}>
            {/* Upper arm red cap + black side */}
            <path
              d="M110 53 C121 57 125 74 120 96 L108 94 C111 78 109 67 104 60 Z"
              fill="#0d0f14"
              stroke="#050608"
              strokeWidth="2"
            />
            <path
              d="M106 52 C116 55 121 67 119 84 L108 82 C108 70 105 62 100 58 Z"
              fill="#e50914"
              stroke="#050608"
              strokeWidth="1.8"
            />
            <path
              d="M106 52 C116 55 121 67 119 84 L108 82 C108 70 105 62 100 58 Z"
              fill={`url(#${idPrefix}-web-tight)`}
            />
            {/* Forearm & hand down to perch edge */}
            <path
              d="M119 86 C113 108 104 132 94 150 L81 148 C89 128 98 105 106 84 Z"
              fill="#e50914"
              stroke="#050608"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path
              d="M119 86 C113 108 104 132 94 150 L81 148 C89 128 98 105 106 84 Z"
              fill={`url(#${idPrefix}-web-tight)`}
            />
            {/* Sharp white comic rim light on forearm */}
            <path
              d="M116 90 C110 110 102 128 93 144"
              stroke="#ffffff"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            {/* Gripping hand on card edge */}
            <path
              d="M78 147 L95 147 L93 157 L74 158 L71 153 Z"
              fill="#e50914"
              stroke="#050608"
              strokeWidth="1.9"
            />
          </g>

          {/* Masked Head (rotates smoothly toward cursor!) */}
          <g ref={headRef} style={{ transformOrigin: '78px 46px' }}>
            {/* Spider-Sense tingle lines (toggled smoothly via ref opacity/transform) */}
            <g ref={senseRef} style={{ opacity: 0, transformOrigin: '72px 12px' }}>
              <path
                d="M44 26 L31 18 M50 15 L42 3 M64 9 L62 -4 M84 11 L90 -2 M96 19 L107 10 M100 31 L114 27"
                stroke="#ff3b47"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </g>

            {/* Head silhouette */}
            <path
              d="M54 34 C53 16 64 9 76 11 C88 13 96 24 94 38 C92 50 84 58 75 58 C65 58 55 48 54 34 Z"
              fill="#e50914"
              stroke="#050608"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Radial mask web grid converging between the eyes (iconic!) */}
            <g stroke="#0b0c10" strokeWidth="0.95" opacity="0.72" fill="none">
              <path d="M74 37 L74 11 M74 37 L63 14 M74 37 L55 24 M74 37 L55 37 M74 37 L62 52 M74 37 L74 58 M74 37 L86 52 M74 37 L93 38 M74 37 L91 22 M74 37 L84 13" />
              {/* Concentric curved mask rings */}
              <ellipse cx="74" cy="36" rx="11" ry="13" />
              <ellipse cx="74" cy="35" rx="18" ry="21" />
            </g>
            {/* White rim light along crown of mask */}
            <path
              d="M77 12 C86 14 92 21 93 30"
              stroke="#ffffff"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Sharp iconic black-rimmed white lenses (animated independently on Spider-Sense!) */}
            <path
              ref={eyeLRef}
              d="M57.5 30.5 C61 28 67.5 31 70 37.5 C64.5 39.5 58.5 36.5 57.5 30.5 Z"
              fill="#ffffff"
              stroke="#050608"
              strokeWidth="3.1"
              strokeLinejoin="round"
            />
            <path
              ref={eyeRRef}
              d="M89.5 29.5 C86 27 79.5 30.5 77.5 37.5 C83 39.5 89 36 89.5 29.5 Z"
              fill="#ffffff"
              stroke="#050608"
              strokeWidth="3.1"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}

/**
 * Page-wide interactive Spider-Man companion for the Spider-Man theme.
 * - Physically swings & jumps across actual DOM cards/sections from Hero down to Footer
 * - Shoots a live silky SVG web line from his wrist to an anchor above his arc on big jumps/swings
 * - Articulated limbs react smoothly in real time: perched crouch, mid-air leap, web swing,
 *   breathing, head tracking toward the mouse cursor, and Spider-Sense dodge reactions!
 */
export function SwingingSpiderMan() {
  const [enabled, setEnabled] = useState(true);
  const [isCompact, setIsCompact] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  // DOM refs for 60fps imperative animation loop (zero React re-renders per frame!)
  const overlayRef = useRef(null);
  const charWrapRef = useRef(null);
  const webLineRef = useRef(null);
  const webAnchorDotRef = useRef(null);
  const dustRingRef = useRef(null);

  const poseRef = useRef(null);
  const headRef = useRef(null);
  const torsoRef = useRef(null);
  const shootArmRef = useRef(null);
  const frontArmRef = useRef(null);
  const backLegRef = useRef(null);
  const frontLegRef = useRef(null);
  const eyeLRef = useRef(null);
  const eyeRRef = useRef(null);
  const senseRef = useRef(null);

  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const charSize = isCompact ? 88 : 124;
    const footBaseline = charSize * (158 / 185);

    let waypoints = collectWaypoints(isCompact);
    if (!waypoints.length) return;

    const state = {
      x: waypoints[0].x,
      y: waypoints[0].y,
      activeIdx: 0,
      facing: waypoints[0].face || -1,
      mode: 'perched', // 'perched' | 'jumping'
      useAltSide: false,
      // Jump arc properties
      jumpStartX: waypoints[0].x,
      jumpStartY: waypoints[0].y,
      jumpEndX: waypoints[0].x,
      jumpEndY: waypoints[0].y,
      jumpStartTime: 0,
      jumpDuration: 720,
      jumpArcHeight: 90,
      useWeb: false,
      anchorX: waypoints[0].x,
      anchorY: waypoints[0].y - 180,
      // Landing cushion / impact ring
      landTime: -9999,
      landX: waypoints[0].x,
      landY: waypoints[0].y,
      // Mouse tracking (viewport coordinates)
      mouseClientX: window.innerWidth * 0.5,
      mouseClientY: window.innerHeight * 0.4,
      headAngleSmooth: 0,
      torsoLeanSmooth: 0,
      // Spider-Sense state
      senseUntil: 0,
      nearSince: 0,
      lastDodgeAt: 0,
      // Cached doc height
      docW: document.documentElement.scrollWidth,
      docH: document.documentElement.scrollHeight,
    };

    const syncOverlayBounds = () => {
      const overlay = overlayRef.current;
      if (!overlay) return;
      state.docW = Math.max(window.innerWidth, document.documentElement.scrollWidth);
      state.docH = Math.max(window.innerHeight, document.documentElement.scrollHeight);
      overlay.style.height = `${state.docH}px`;
      const svg = overlay.querySelector('svg[data-weblayer="true"]');
      if (svg) {
        svg.setAttribute('viewBox', `0 0 ${state.docW} ${state.docH}`);
        svg.setAttribute('width', `${state.docW}`);
        svg.setAttribute('height', `${state.docH}`);
      }
    };

    const refreshWaypoints = () => {
      waypoints = collectWaypoints(isCompact);
      syncOverlayBounds();
      if (state.mode === 'perched' && waypoints.length) {
        const clampedIdx = clamp(state.activeIdx, 0, waypoints.length - 1);
        state.activeIdx = clampedIdx;
        const wp = waypoints[clampedIdx];
        state.x = state.useAltSide ? wp.altX : wp.x;
        state.y = wp.y;
      }
    };

    const startJumpTo = (targetX, targetY, faceDir, preferWeb = false) => {
      const dx = targetX - state.x;
      const dy = targetY - state.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 18) return;

      const now = performance.now();
      state.mode = 'jumping';
      state.jumpStartX = state.x;
      state.jumpStartY = state.y;
      state.jumpEndX = targetX;
      state.jumpEndY = targetY;
      state.jumpStartTime = now;
      state.jumpDuration = clamp(500 + dist * 0.62, 540, 1080);
      state.jumpArcHeight = clamp(Math.abs(dx) * 0.3 + 58, 64, 170);
      state.facing = Math.abs(dx) > 16 ? (dx > 0 ? 1 : -1) : faceDir;
      state.useWeb = preferWeb || dist > 180;
      state.anchorX = (state.jumpStartX + state.jumpEndX) * 0.5 + (dx >= 0 ? 35 : -35);
      state.anchorY = Math.max(12, Math.min(state.jumpStartY, state.jumpEndY) - (isCompact ? 130 : 210));
    };

    const pickWaypointForScroll = () => {
      if (!waypoints.length) return;
      const vh = window.innerHeight || 800;
      const focusY = window.scrollY + vh * 0.44;
      const atBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 90;

      let bestIdx = 0;
      if (atBottom) {
        bestIdx = waypoints.length - 1;
      } else {
        let bestDist = Infinity;
        for (let i = 0; i < waypoints.length; i++) {
          const d = Math.abs(waypoints[i].y - focusY);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = i;
          }
        }
      }

      if (bestIdx !== state.activeIdx) {
        const wp = waypoints[bestIdx];
        state.activeIdx = bestIdx;
        state.useAltSide = false;
        startJumpTo(wp.x, wp.y, wp.face, wp.preferWeb);
      }
    };

    const handlePointerMove = (e) => {
      state.mouseClientX = e.clientX;
      state.mouseClientY = e.clientY;
    };

    const handleScroll = () => {
      pickWaypointForScroll();
    };

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        refreshWaypoints();
        const wp = waypoints[clamp(state.activeIdx, 0, waypoints.length - 1)];
        if (wp && state.mode === 'perched') {
          state.x = wp.x;
          state.y = wp.y;
        }
      }, 120);
    };

    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(refreshWaypoints, 160);
    });
    ro.observe(document.body);

    const mo = new MutationObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(refreshWaypoints, 180);
    });
    const projectsEl = document.querySelector('#projects');
    if (projectsEl) {
      mo.observe(projectsEl, { childList: true, subtree: true });
    }

    syncOverlayBounds();
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    // Initial scroll alignment (e.g. if user reloads mid-page)
    setTimeout(() => {
      refreshWaypoints();
      pickWaypointForScroll();
    }, 120);

    let rafId;
    const tick = (now) => {
      const charWrap = charWrapRef.current;
      const webLine = webLineRef.current;
      const webDot = webAnchorDotRef.current;
      const dustRing = dustRingRef.current;

      if (!charWrap) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      // Compute position, body bank, and limb angles
      let bodyRotate = 0;
      let squashX = 1;
      let squashY = 1;
      let shootArmRot = 0;
      let frontArmRot = 0;
      let backLegRot = 0;
      let frontLegRot = 0;
      let torsoBreathY = 0;
      let showWeb = false;
      let wristX = state.x;
      let wristY = state.y;

      const tIdle = now * 0.0022;

      if (state.mode === 'jumping') {
        const rawT = clamp((now - state.jumpStartTime) / state.jumpDuration, 0, 1);
        const eased = easeInOutCubic(rawT);

        // Parabolic leap curve (or deeper pendulum swoop when swinging on web)
        const arcDepth = state.useWeb ? state.jumpArcHeight * 0.55 : -state.jumpArcHeight;
        const arcOffset = Math.sin(eased * Math.PI) * arcDepth;
        const prevX = state.x;
        const prevY = state.y;

        state.x = lerp(state.jumpStartX, state.jumpEndX, eased);
        state.y = lerp(state.jumpStartY, state.jumpEndY, eased) + arcOffset;

        const vx = state.x - prevX;
        const vy = state.y - prevY;

        // Dynamic body banking into the flight path
        const flightAngle = clamp(vx * state.facing * 1.45 + vy * 0.45, -28, 28);
        bodyRotate = flightAngle * Math.sin(rawT * Math.PI);

        // Subtle mid-air stretch / landing anticipation
        const airStretch = Math.sin(rawT * Math.PI) * 0.07;
        squashX = 1 - airStretch * 0.5;
        squashY = 1 + airStretch;

        // Natural limb swings in mid-air
        const swingPhase = Math.sin(rawT * Math.PI);
        if (state.useWeb && rawT > 0.05 && rawT < 0.88) {
          showWeb = true;
          // Aim shooting arm directly toward the live web anchor dot using exact math!
          const shoulderLocalX = 69;
          const shoulderLocalY = 61;
          const shoulderWorldX =
            state.x + state.facing * ((shoulderLocalX - 90) / 185) * charSize;
          const shoulderWorldY =
            state.y - footBaseline + (shoulderLocalY / 185) * charSize;
          const toAnchorWorldX = state.anchorX - shoulderWorldX;
          const toAnchorWorldY = state.anchorY - shoulderWorldY;
          // Convert direction into mirrored local SVG coordinates (arm rests pointing down: +Y = 0deg)
          const localToAnchorX = toAnchorWorldX * state.facing;
          const localToAnchorY = toAnchorWorldY;
          const aimRad = Math.atan2(-localToAnchorX, localToAnchorY);
          const targetDeg = clamp((aimRad * 180) / Math.PI, -178, 178);
          shootArmRot = lerp(0, targetDeg, Math.min(1, swingPhase * 1.45));

          // Compute exact world position of hand (distance ~86 SVG units from shoulder along arm)
          const actualRad = (shootArmRot * Math.PI) / 180;
          const handOffsetLocalX = -Math.sin(actualRad) * 84;
          const handOffsetLocalY = Math.cos(actualRad) * 84;
          wristX =
            shoulderWorldX + state.facing * (handOffsetLocalX / 185) * charSize;
          wristY = shoulderWorldY + (handOffsetLocalY / 185) * charSize;

          frontArmRot = lerp(0, -40, swingPhase);
          backLegRot = lerp(0, 32, swingPhase);
          frontLegRot = lerp(0, -26, swingPhase);
        } else {
          // Acrobatic tucked jump pose
          shootArmRot = lerp(0, -82, swingPhase);
          frontArmRot = lerp(0, -48, swingPhase);
          backLegRot = lerp(0, 26, swingPhase);
          frontLegRot = lerp(0, -32, swingPhase);
        }

        if (rawT >= 1) {
          state.mode = 'perched';
          state.x = state.jumpEndX;
          state.y = state.jumpEndY;
          state.landTime = now;
          state.landX = state.x;
          state.landY = state.y;
        }
      } else {
        // Perched on card/section edge — natural breathing & landing cushion
        const sinceLand = now - state.landTime;
        if (sinceLand >= 0 && sinceLand < 320) {
          const k = sinceLand / 320;
          const damp = Math.sin(k * Math.PI) * (1 - k);
          squashX = 1 + damp * 0.22;
          squashY = 1 - damp * 0.2;
          torsoBreathY = damp * 7;
        } else {
          torsoBreathY = Math.sin(tIdle) * 1.9;
        }

        // Gentle forearm settle breathing
        shootArmRot = Math.sin(tIdle * 0.8) * 1.6;
        frontArmRot = -Math.sin(tIdle * 0.8) * 1.8;
      }

      // Mouse proximity, head tracking & Spider-Sense reflex!
      const mouseDocX = state.mouseClientX + (window.scrollX || 0);
      const mouseDocY = state.mouseClientY + (window.scrollY || 0);
      const headCenterY = state.y - charSize * 0.56;
      const mdx = mouseDocX - state.x;
      const mdy = mouseDocY - headCenterY;
      const mDist = Math.hypot(mdx, mdy);

      // Desired head angle toward cursor (accounting for facing mirror!)
      const localDx = mdx * state.facing;
      const targetHeadAngle = clamp(
        (Math.atan2(mdy, Math.max(40, Math.abs(localDx) + 45)) * 180) / Math.PI * 0.55,
        -18,
        18
      );
      const targetTorsoLean = clamp((mdx / (window.innerWidth || 1000)) * state.facing * 9, -7, 7);

      state.headAngleSmooth = lerp(state.headAngleSmooth, targetHeadAngle, 0.14);
      state.torsoLeanSmooth = lerp(state.torsoLeanSmooth, targetTorsoLean, 0.08);

      // Trigger Spider-Sense tingle when mouse approaches him
      if (mDist < 120) {
        state.senseUntil = Math.max(state.senseUntil, now + 520);
        if (state.nearSince === 0) state.nearSince = now;
        // Playful hop to alternate corner of the same card if hovered close!
        if (
          state.mode === 'perched' &&
          mDist < 72 &&
          now - state.nearSince > 240 &&
          now - state.lastDodgeAt > 1400
        ) {
          const wp = waypoints[state.activeIdx];
          if (wp) {
            state.lastDodgeAt = now;
            state.nearSince = 0;
            state.useAltSide = !state.useAltSide;
            const nextX = state.useAltSide ? wp.altX : wp.x;
            startJumpTo(nextX, wp.y, nextX < wp.x ? 1 : -1, false);
          }
        }
      } else {
        state.nearSince = 0;
      }

      const senseOn = now < state.senseUntil;

      // Apply DOM transforms (100% GPU-composited!)
      charWrap.style.transform = `translate3d(${(state.x - charSize / 2).toFixed(1)}px, ${(
        state.y - footBaseline
      ).toFixed(1)}px, 0) scaleX(${(state.facing * squashX).toFixed(3)}) scaleY(${squashY.toFixed(
        3
      )}) rotate(${bodyRotate.toFixed(2)}deg)`;

      if (torsoRef.current) {
        torsoRef.current.style.transform = `translateY(${torsoBreathY.toFixed(2)}px) rotate(${state.torsoLeanSmooth.toFixed(
          2
        )}deg)`;
      }
      if (headRef.current) {
        headRef.current.style.transform = `rotate(${state.headAngleSmooth.toFixed(2)}deg)`;
      }
      if (shootArmRef.current) {
        shootArmRef.current.style.transform = `rotate(${shootArmRot.toFixed(2)}deg)`;
      }
      if (frontArmRef.current) {
        frontArmRef.current.style.transform = `rotate(${frontArmRot.toFixed(2)}deg)`;
      }
      if (backLegRef.current) {
        backLegRef.current.style.transform = `rotate(${backLegRot.toFixed(2)}deg)`;
      }
      if (frontLegRef.current) {
        frontLegRef.current.style.transform = `rotate(${frontLegRot.toFixed(2)}deg)`;
      }

      // Expressive Spider-Man eye squint on Spider-Sense!
      if (eyeLRef.current && eyeRRef.current) {
        if (senseOn) {
          eyeLRef.current.setAttribute(
            'd',
            'M57.5 31.8 C61 29.8 67.5 32.5 70 36.8 C64.5 37.8 58.5 35.8 57.5 31.8 Z'
          );
          eyeRRef.current.setAttribute(
            'd',
            'M89.5 31 C86 29 79.5 32 77.5 36.8 C83 37.8 89 35.2 89.5 31 Z'
          );
        } else {
          eyeLRef.current.setAttribute(
            'd',
            'M57.5 30.5 C61 28 67.5 31 70 37.5 C64.5 39.5 58.5 36.5 57.5 30.5 Z'
          );
          eyeRRef.current.setAttribute(
            'd',
            'M89.5 29.5 C86 27 79.5 30.5 77.5 37.5 C83 39.5 89 36 89.5 29.5 Z'
          );
        }
      }

      if (senseRef.current) {
        senseRef.current.style.opacity = senseOn ? '1' : '0';
        if (senseOn) {
          const pulse = 1 + Math.sin(now * 0.04) * 0.08;
          senseRef.current.style.transform = `scale(${pulse.toFixed(3)})`;
        }
      }

      // Subtle tautness sag while web is active (snaps tight at peak of swing)
      if (webLine && webDot) {
        if (showWeb) {
          const midX = (wristX + state.anchorX) * 0.5;
          const midY = (wristY + state.anchorY) * 0.5 + 8;
          webLine.setAttribute(
            'd',
            `M ${wristX.toFixed(1)} ${wristY.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(
              1
            )} ${state.anchorX.toFixed(1)} ${state.anchorY.toFixed(1)}`
          );
          webLine.style.opacity = '0.92';
          webDot.setAttribute('cx', state.anchorX.toFixed(1));
          webDot.setAttribute('cy', state.anchorY.toFixed(1));
          webDot.style.opacity = '0.85';
        } else {
          webLine.style.opacity = '0';
          webDot.style.opacity = '0';
        }
      }

      // Subtle landing impact ring on card corner
      if (dustRing) {
        const dt = now - state.landTime;
        if (dt >= 0 && dt < 360) {
          const p = dt / 360;
          dustRing.setAttribute('cx', state.landX.toFixed(1));
          dustRing.setAttribute('cy', state.landY.toFixed(1));
          dustRing.setAttribute('rx', (10 + p * 34).toFixed(1));
          dustRing.setAttribute('ry', (3 + p * 9).toFixed(1));
          dustRing.style.opacity = ((1 - p) * 0.55).toFixed(3);
        } else {
          dustRing.style.opacity = '0';
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [enabled, isCompact]);

  const charSize = isCompact ? 88 : 124;

  return (
    <>
      {enabled && (
        <div
          ref={overlayRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 z-[44] overflow-x-clip"
        >
          {/* Full-document SVG layer for live silk web lines & landing ripple */}
          <svg
            data-weblayer="true"
            className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible"
          >
            <path
              ref={webLineRef}
              d=""
              fill="none"
              stroke="rgba(255,255,255,0.92)"
              strokeWidth="2.1"
              strokeLinecap="round"
              style={{ opacity: 0, filter: 'drop-shadow(0 0 5px rgba(255,255,255,0.6))' }}
            />
            <circle
              ref={webAnchorDotRef}
              cx="0"
              cy="0"
              r="5"
              fill="rgba(255,255,255,0.85)"
              stroke="rgba(229,9,20,0.65)"
              strokeWidth="1.5"
              style={{ opacity: 0 }}
            />
            <ellipse
              ref={dustRingRef}
              cx="0"
              cy="0"
              rx="10"
              ry="3"
              fill="none"
              stroke="rgba(255,255,255,0.8)"
              strokeWidth="1.8"
              style={{ opacity: 0 }}
            />
          </svg>

          {/* Articulated Spider-Man character */}
          <div
            ref={charWrapRef}
            style={{
              width: `${charSize}px`,
              height: `${charSize}px`,
              transformOrigin: '50% 82%',
              willChange: 'transform',
            }}
            className="absolute top-0 left-0 pointer-events-none"
          >
            <DetailedSpiderManSvg
              idPrefix="spidey-main"
              poseRef={poseRef}
              headRef={headRef}
              torsoRef={torsoRef}
              eyeLRef={eyeLRef}
              eyeRRef={eyeRRef}
              shootArmRef={shootArmRef}
              frontArmRef={frontArmRef}
              backLegRef={backLegRef}
              frontLegRef={frontLegRef}
              senseRef={senseRef}
            />
          </div>
        </div>
      )}

      {/* Discreet bottom-left toggle pill */}
      <button
        type="button"
        onClick={() => setEnabled((prev) => !prev)}
        aria-label={enabled ? 'Hide Spider-Man' : 'Show Spider-Man'}
        title={enabled ? 'Hide Spider-Man' : 'Show Spider-Man'}
        className="fixed bottom-6 left-5 z-[46] inline-flex items-center gap-1.5 rounded-full bg-[#190a0d]/92 border border-[#e50914]/50 px-3.5 py-2 text-xs font-mono text-slate-100 backdrop-blur-md hover:border-[#e50914] hover:text-white transition-colors shadow-xl cursor-pointer"
      >
        {enabled ? (
          <Eye className="w-3.5 h-3.5 text-[#ff4d5a]" />
        ) : (
          <EyeOff className="w-3.5 h-3.5 text-slate-400" />
        )}
        <span>{enabled ? 'Spidey ON' : 'Spidey OFF'}</span>
      </button>
    </>
  );
}
