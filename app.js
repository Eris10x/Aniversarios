/* ==========================================================================
   CONFIGURACIÓN DE LOS 16 PLANETAS (FÁCIL DE EDITAR PARA FUTURAS CITAS)
   ==========================================================================
   Para agregar una cita nueva en los planetas 5 al 16:
   1. Cambia `isEmpty: true` a `isEmpty: false`
   2. Actualiza `name`, `emoji`, `theme`, `specialBadge` (opcional) e `itinerary`.
   ========================================================================== */
const PLANETAS_CITAS = [
  {
    id: 1,
    name: "Rey León",
    fullTitle: "Planeta 1 • El Rey León",
    emoji: "🦁👑",
    theme: "lionking",
    isEmpty: false,
    itinerary: [
      "🏛️✨ Soumaya",
      "🦁👑 Rey León en Teatro Telcel",
      "🥐🧁✨ Desayuno en Ladurée",
      "☀️🚶‍♂️🚶‍♀️ Caminar en Polanco"
    ],
    footerNote: "Nuestra primera gran aventura juntos bajo las estrellas ✨"
  },
  {
    id: 2,
    name: "Acuario Michin",
    fullTitle: "Planeta 2 • Mundo Acuático",
    emoji: "🐧🦦🐒",
    theme: "aquarium",
    isEmpty: false,
    itinerary: [
      "🐧🦦🐒 Acuario Michin (capibaras, lémures y pingüinos)",
      "🍣🧟‍♂️🚄 Sushi + Tren a Busan",
      "☕📚🌿 Cafebrería El Péndulo"
    ],
    footerNote: "Entre capibaras, lémures, pingüinos, sushi y libros 💕"
  },
  {
    id: 3,
    name: "Lago de los Cisnes",
    fullTitle: "Planeta 3 • Auditorio Nacional",
    emoji: "🦢🩰✨",
    theme: "swanlake",
    isEmpty: false,
    itinerary: [
      "🪪🏬 Explorar plaza para la licencia",
      "🧀🥤🌠 Quesadillas con Chocomilk + Your Name",
      "🦢🩰✨ Lago de los Cisnes en Auditorio Nacional"
    ],
    footerNote: "De Your Name a una noche mágica de ballet 🌌"
  },
  {
    id: 4,
    name: "Cirque ECHO",
    fullTitle: "Planeta 4 • Cirque du Soleil ECHO",
    emoji: "🎪🤍💖",
    cardBadge: "💖 ¡Aquí fuimos novios!",
    specialBanner: "💖 ¡Aquí empezamos a ser novios! (19-11-26) 💖",
    theme: "echo",
    isEmpty: false,
    isNovios: true,
    itinerary: [
      "🎨🖼️ Museo Jumex",
      "🎪✨🤍 Cirque du Soleil ECHO en Gran Carpa Santa Fe",
      "☕💥😅 La caída del Starbucks (culpa de ojeritas)",
      "🥐☕✨ Desayuno Casa Simera",
      "📸🎞️💕 Photo Booth",
      "⛏️🟩🧱 Experiencia Minecraft",
      "📚🏛️✨ Biblioteca Vasconcelos",
      "🧳🎒 Empacar",
      "🚌🌙❤️ Viajar a Jiquilpan y dormir juntos <3 (y con 28 personas más)",
      "💐🏡🥰 Conocer a tu mami y a Jiquilpan"
    ],
    footerNote: "El planeta más especial de nuestra galaxia: el inicio de nuestro noviazgo ❤️"
  },
  {
    id: 5,
    name: "Morelia Navideña",
    fullTitle: "Planeta 5 • Morelia Navideña 🦒🎄",
    emoji: "🦒🎄",
    theme: "christmas_giraffe",
    isEmpty: false,
    itinerary: [
      "🦒🎄 Zoológico Morelia",
      "🍰🍫 Ir a Barceló por postres para diabéticos",
      "🍽️⛪✨ Cena con vista a la catedral",
      "🎆⛪🌟 Ver el encendido de la catedral",
      "🏠🍪🎄 Armar la casa dúplex de jengibre resistente contra terremotos",
      "🎨🖌️😂 Pintar en lienzo (con humillación incluida de Mikassita Picasso)",
      "🏰🛋️💥 Hacer un fuerte (que es capaz de resistir la bomba de Hiroshima y Nagasaki)",
      "😴🌙❤️ Dormir (Ojeritas en \"C\" y Mikassita en la esquina)",
      "🛍️🏔️ Ir a Altozano",
      "🍳⭐ Desayunar en un restaurante de estrella Michelin (bajo nuestra percepción)",
      "🧋💜 Boba de postre (Ojeritas probó el taro)",
      "🏬😏 Ir a SEARS (me entiende)",
      "🕯️🧴✨ Ir a Bath and Body",
      "🍨👑 Probar nieve de pasta y chongo (puro team pasta)",
      "🥤💥💸 La caída del Gatorade (culpa de Mikassita, pero más de la gravedad) y la estafa de 10 pesos"
    ],
    footerNote: "Jirafas, Navidad, jengibre y aventuras inolvidables en Morelia 🦒🎄❤️"
  },
  // Planetas 6 al 16 (vacíos, listos para llenar en cada nueva cita)
  ...Array.from({ length: 11 }, (_, idx) => {
    const num = idx + 6;
    return {
      id: num,
      name: `Cita #${num}`,
      fullTitle: `Planeta ${num} • Próxima Cita`,
      emoji: "🪐",
      theme: "empty",
      isEmpty: true,
      hueIndex: idx,
      itinerary: [],
      footerNote: "Mundo por descubrir — Reservado para nuestra próxima cita ✨"
    };
  })
];

// Fechas clave
const ANNIVERSARY_START = new Date(2026, 10, 19, 0, 0, 0); // 19 Nov 2026
const KASS_BIRTHDAY_MONTH = 7; // Agosto (0-indexed)
const KASS_BIRTHDAY_DAY = 9;
const ERICK_BIRTHDAY_MONTH = 3; // Abril (0-indexed)
const ERICK_BIRTHDAY_DAY = 16;

// Estado global de la app
const appState = {
  // 0 = Normal (19-11-26), 1 = Kass (9 Ago - Rosa), 2 = Erick (16 Abr - Plateado / 16 Azul Oscuro)
  constellationMode: 0,
  // 'next' = Próximo Aniversario, 'together' = Cuánto Tiempo Llevamos Juntos
  clockViewMode: "next"
};

/* ==========================================================================
   1. COMPUERTA DE ACCESO (ACEPTA SOLO LA FECHA 19-11-26 + TECLADO ESPACIAL)
   ========================================================================== */
function initAirlock() {
  const overlay = document.getElementById("airlock-overlay");
  const form = document.getElementById("airlock-form");
  const input = document.getElementById("access-input");
  const errorEl = document.getElementById("airlock-error");
  const terminal = overlay.querySelector(".airlock-terminal");
  const mainUniverse = document.getElementById("main-universe");
  const keypad = document.getElementById("airlock-keypad");

  const VALID_DATES = new Set([
    "19-11-26",
    "19/11/26",
    "19.11.26",
    "19 11 26",
    "191126",
    "19-11-2026",
    "19/11/2026",
    "19.11.2026",
    "19 11 2026",
    "19112026"
  ]);

  if (keypad) {
    keypad.addEventListener("click", (e) => {
      const btn = e.target.closest(".key-btn");
      if (!btn) return;
      const key = btn.dataset.key;
      errorEl.textContent = "";

      if (key === "back") {
        input.value = input.value.slice(0, -1);
      } else if (input.value.length < 10) {
        input.value += key;
      }
      input.focus();
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = input.value.trim().replace(/\s+/g, " ");
    const normalized = raw.toLowerCase();

    if (VALID_DATES.has(normalized)) {
      errorEl.textContent = "";
      overlay.classList.add("unlocked");
      document.body.classList.remove("locked");
      mainUniverse.setAttribute("aria-hidden", "false");
      window.dispatchEvent(new Event("resize"));
      setTimeout(() => window.dispatchEvent(new Event("resize")), 150);
      setTimeout(() => {
        if (typeof checkMonthlyAnniversaryBanner === "function") {
          checkMonthlyAnniversaryBanner();
        }
      }, 950);
    } else {
      errorEl.textContent = "Código incorrecto 🚀 Inserta nuestra fecha especial (DD-MM-AA)";
      terminal.classList.remove("shake");
      void terminal.offsetWidth;
      terminal.classList.add("shake");
      input.focus();
    }
  });
}

/* ==========================================================================
   2. FONDO ESPACIAL DINÁMICO (ESTRELLAS ROSITAS Y PLATEADAS + FUGACES)
   ========================================================================== */
function initSpaceBackground() {
  const canvas = document.getElementById("space-bg-canvas");
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let stars = [];
  let shootingStars = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(220, Math.floor((w * h) / 7000));
    stars = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.55 + 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.028,
      isPinkTint: idx % 2 === 0
    }));
  }

  function spawnShootingStar() {
    if (shootingStars.length < 2 && Math.random() < 0.012) {
      shootingStars.push({
        x: Math.random() * w * 0.8,
        y: Math.random() * h * 0.4,
        vx: 7 + Math.random() * 6,
        vy: 3 + Math.random() * 4,
        life: 1
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);

    for (const s of stars) {
      s.phase += s.speed;
      const alpha = 0.28 + 0.52 * (0.5 + 0.5 * Math.sin(s.phase));
      let tint = s.isPinkTint ? "255, 188, 224" : "228, 232, 240";
      if (appState.constellationMode === 1) tint = "255, 185, 225";
      else if (appState.constellationMode === 2) tint = s.isPinkTint ? "245, 248, 255" : "205, 214, 228";

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${tint}, ${alpha.toFixed(2)})`;
      ctx.fill();
    }

    spawnShootingStar();
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      ctx.save();
      const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 8, st.y - st.vy * 8);
      grad.addColorStop(0, `rgba(255, 225, 242, ${st.life})`);
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(st.x - st.vx * 8, st.y - st.vy * 8);
      ctx.stroke();
      ctx.restore();

      st.x += st.vx;
      st.y += st.vy;
      st.life -= 0.025;
      if (st.life <= 0) shootingStars.splice(i, 1);
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

/* ==========================================================================
   3. CONSTELACIÓN DE ESTRELLAS: 19-11-26 -> 9 ROSA -> 16 NEGRO/ROJO
   ========================================================================== */
function initStarConstellation() {
  const stage = document.getElementById("constellation-stage");
  const canvas = document.getElementById("constellation-canvas");
  const ctx = canvas.getContext("2d");
  const hintEl = document.getElementById("constellation-hint");

  // Definición de cada carácter como puntos estelares (nodes) y líneas de constelación (edges)
  const GLYPHS = {
    "0": {
      nodes: [[0.2, 0.1], [0.8, 0.1], [0.9, 0.5], [0.8, 0.9], [0.2, 0.9], [0.1, 0.5]],
      edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]
    },
    "1": {
      nodes: [[0.25, 0.25], [0.55, 0.08], [0.55, 0.92], [0.25, 0.92], [0.85, 0.92]],
      edges: [[0, 1], [1, 2], [3, 2], [2, 4]]
    },
    "2": {
      nodes: [[0.15, 0.22], [0.45, 0.08], [0.82, 0.18], [0.85, 0.44], [0.15, 0.92], [0.88, 0.92]],
      edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]]
    },
    "3": {
      nodes: [[0.18, 0.14], [0.78, 0.14], [0.85, 0.35], [0.42, 0.49], [0.86, 0.68], [0.78, 0.9], [0.18, 0.9]],
      edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]]
    },
    "6": {
      nodes: [[0.8, 0.12], [0.35, 0.1], [0.15, 0.45], [0.18, 0.85], [0.55, 0.92], [0.86, 0.72], [0.76, 0.5], [0.22, 0.5]],
      edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]
    },
    "9": {
      nodes: [[0.2, 0.88], [0.68, 0.9], [0.86, 0.52], [0.84, 0.15], [0.46, 0.08], [0.16, 0.26], [0.24, 0.5], [0.82, 0.5]],
      edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]
    },
    "-": {
      nodes: [[0.2, 0.5], [0.8, 0.5]],
      edges: [[0, 1]]
    },
    " ": { nodes: [], edges: [] },
    "A": {
      nodes: [[0.1, 0.92], [0.5, 0.08], [0.9, 0.92], [0.26, 0.6], [0.74, 0.6]],
      edges: [[0, 1], [1, 2], [3, 4]]
    },
    "B": {
      nodes: [[0.15, 0.08], [0.15, 0.92], [0.72, 0.12], [0.82, 0.3], [0.65, 0.48], [0.15, 0.48], [0.85, 0.7], [0.72, 0.92]],
      edges: [[0, 1], [0, 2], [2, 3], [3, 4], [4, 5], [4, 6], [6, 7], [7, 1]]
    },
    "D": {
      nodes: [[0.18, 0.08], [0.18, 0.92], [0.68, 0.14], [0.88, 0.5], [0.68, 0.88]],
      edges: [[0, 1], [0, 2], [2, 3], [3, 4], [4, 1]]
    },
    "E": {
      nodes: [[0.82, 0.1], [0.2, 0.1], [0.2, 0.5], [0.72, 0.5], [0.2, 0.9], [0.82, 0.9]],
      edges: [[0, 1], [1, 2], [2, 3], [2, 4], [4, 5]]
    },
    "G": {
      nodes: [[0.82, 0.18], [0.46, 0.08], [0.14, 0.32], [0.14, 0.72], [0.48, 0.92], [0.84, 0.78], [0.84, 0.52], [0.54, 0.52]],
      edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]
    },
    "I": {
      nodes: [[0.25, 0.1], [0.75, 0.1], [0.5, 0.1], [0.5, 0.9], [0.25, 0.9], [0.75, 0.9]],
      edges: [[0, 1], [2, 3], [4, 5]]
    },
    "L": {
      nodes: [[0.22, 0.08], [0.22, 0.9], [0.84, 0.9]],
      edges: [[0, 1], [1, 2]]
    },
    "O": {
      nodes: [[0.22, 0.12], [0.78, 0.12], [0.9, 0.5], [0.78, 0.88], [0.22, 0.88], [0.1, 0.5]],
      edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]
    },
    "R": {
      nodes: [[0.18, 0.92], [0.18, 0.08], [0.74, 0.12], [0.84, 0.32], [0.68, 0.5], [0.18, 0.5], [0.86, 0.92]],
      edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [4, 6]]
    },
    "S": {
      nodes: [[0.82, 0.16], [0.44, 0.08], [0.16, 0.28], [0.5, 0.5], [0.84, 0.72], [0.5, 0.92], [0.16, 0.84]],
      edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]]
    },
    "T": {
      nodes: [[0.12, 0.1], [0.88, 0.1], [0.5, 0.1], [0.5, 0.92]],
      edges: [[0, 1], [2, 3]]
    }
  };

  // Sub-estados de animación para que el toque en el 9 sea visualmente espectacular:
  // 'idle_normal': muestra "19-11-26"
  // 'turning_pink': el 9 se ilumina rosa antes de cambiar la fecha (750ms)
  // 'kass_date': muestra "9 DE AGOSTO DEL 2002" en estrellas rosas
  // 'flipping_16': el 9 se invierte 180° junto al 1 formando "16" en azul oscuro (950ms)
  // 'erick_date': muestra "16 DE ABRIL DEL 2003" con "16" en azul oscuro sobre fondo plateado
  let animPhase = "idle_normal";
  let phaseTimer = null;
  let phaseStart = performance.now();
  let nineHitbox = null;
  let tClock = 0;

  // Mini-estrellas rositas y plateadas tenues en el fondo del primer tercio
  const miniStars = Array.from({ length: 46 }, (_, i) => ({
    rx: Math.random(),
    ry: Math.random(),
    r: 0.75 + Math.random() * 1.15,
    phase: Math.random() * Math.PI * 2,
    speed: 0.018 + Math.random() * 0.025,
    pink: i % 2 === 0
  }));

  function resize() {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function applyThemeAndClock(mode) {
    appState.constellationMode = mode;
    document.body.classList.remove("theme-normal", "theme-pink", "theme-silver");
    if (mode === 1) {
      document.body.classList.add("theme-pink");
      hintEl.textContent = "🌸 Cumpleaños de Kassandra • Toca de nuevo para descubrir otro secreto";
    } else if (mode === 2) {
      document.body.classList.add("theme-silver");
      hintEl.textContent = "🤍 Cumpleaños de Erick • Toca de nuevo para volver a 19-11-26";
    } else {
      document.body.classList.add("theme-normal");
      hintEl.textContent = "Toca el 9 estelar ✨";
    }
    updateDigitalClock();
  }

  function drawStarPoint(x, y, radius, coreColor, glowColor, isDarkBlue) {
    ctx.save();
    if (isDarkBlue) {
      // Estrellas azul oscuro profundo con ligero borde plateado para destacar en el fondo plateado
      ctx.shadowColor = "rgba(255, 255, 255, 0.7)";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(x, y, radius * 1.38, 0, Math.PI * 2);
      ctx.fillStyle = "#14348a";
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(x, y, radius * 0.95, 0, Math.PI * 2);
      ctx.fillStyle = "#061547";
      ctx.fill();
    } else {
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 11;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = coreColor;
      ctx.fill();

      // Destello en cruz sutil
      ctx.strokeStyle = glowColor;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(x - radius * 2.0, y);
      ctx.lineTo(x + radius * 2.0, y);
      ctx.moveTo(x, y - radius * 2.0);
      ctx.lineTo(x, y + radius * 2.0);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawGlyph(ch, x, y, gw, gh, opts = {}) {
    const glyph = GLYPHS[ch];
    if (!glyph || glyph.nodes.length === 0) return;

    const {
      lineColor = "rgba(235, 224, 240, 0.62)",
      starCore = "#ffffff",
      starGlow = "#ffb3db",
      lineWidth = 1.6,
      starRadius = 2.6,
      rotation = 0,
      isDarkBlue = false
    } = opts;

    ctx.save();
    const cx = x + gw / 2;
    const cy = y + gh / 2;
    ctx.translate(cx, cy);
    if (rotation !== 0) ctx.rotate(rotation);
    ctx.translate(-gw / 2, -gh / 2);

    // Líneas de constelación
    ctx.beginPath();
    for (const [a, b] of glyph.edges) {
      const p1 = glyph.nodes[a];
      const p2 = glyph.nodes[b];
      ctx.moveTo(p1[0] * gw, p1[1] * gh);
      ctx.lineTo(p2[0] * gw, p2[1] * gh);
    }
    if (isDarkBlue) {
      ctx.strokeStyle = "rgba(226, 232, 240, 0.72)";
      ctx.lineWidth = lineWidth + 2.0;
      ctx.shadowColor = "rgba(255, 255, 255, 0.55)";
      ctx.shadowBlur = 7;
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#081c5c";
      ctx.lineWidth = lineWidth + 0.6;
      ctx.stroke();
    } else {
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = lineWidth;
      ctx.shadowColor = starGlow;
      ctx.shadowBlur = 6;
      ctx.stroke();
    }

    // Estrellas en los vértices
    glyph.nodes.forEach((pt, idx) => {
      const twinkle = 0.85 + 0.25 * Math.sin(tClock * 3 + idx * 1.7 + x * 0.05);
      drawStarPoint(pt[0] * gw, pt[1] * gh, starRadius * twinkle, starCore, starGlow, isDarkBlue);
    });

    ctx.restore();
  }

  function renderTextLine(text, width, height, charCustomFn) {
    const len = text.length;
    const maxW = width * 0.92;
    const unitW = Math.min(maxW / (len * 1.24), height * 0.42);
    const gap = unitW * 0.26;
    const totalW = len * unitW + (len - 1) * gap;
    const gh = Math.min(height * 0.68, unitW * 1.55);
    const startX = (width - totalW) / 2;
    const startY = (height - gh) / 2;

    for (let i = 0; i < len; i++) {
      const ch = text[i];
      const gx = startX + i * (unitW + gap);
      const custom = charCustomFn ? charCustomFn(ch, i, gx, startY, unitW, gh) : {};
      drawGlyph(ch, gx, startY, unitW, gh, custom);
    }
  }

  function renderMiniBgStars(w, h) {
    for (const ms of miniStars) {
      ms.phase += ms.speed;
      // Puntos pequeños suavemente brillantes (no tan intensos)
      const alpha = 0.14 + 0.34 * (0.5 + 0.5 * Math.sin(ms.phase));
      const rgb = appState.constellationMode === 2
        ? (ms.pink ? "248, 250, 252" : "195, 206, 224")
        : (ms.pink ? "255, 165, 214" : "226, 232, 240");
      ctx.beginPath();
      ctx.arc(ms.rx * w, ms.ry * h, ms.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(2)})`;
      ctx.fill();
    }
  }

  function render() {
    tClock += 0.025;
    const rect = stage.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    ctx.clearRect(0, 0, w, h);

    renderMiniBgStars(w, h);

    if (animPhase === "idle_normal" || animPhase === "turning_pink") {
      const text = "19-11-26";
      const len = text.length;
      const unitW = Math.min((w * 0.9) / (len * 1.28), h * 0.45);
      const gap = unitW * 0.28;
      const totalW = len * unitW + (len - 1) * gap;
      const gh = Math.min(h * 0.68, unitW * 1.55);
      const startX = (w - totalW) / 2;
      const startY = (h - gh) / 2;

      for (let i = 0; i < len; i++) {
        const ch = text[i];
        const gx = startX + i * (unitW + gap);
        const isNine = i === 1;

        if (isNine) {
          nineHitbox = { x: gx - 16, y: startY - 14, w: unitW + 32, h: gh + 28 };
        }

        if (isNine && animPhase === "turning_pink") {
          drawGlyph(ch, gx, startY, unitW, gh, {
            lineColor: "rgba(255, 77, 166, 0.95)",
            starCore: "#ffd6ec",
            starGlow: "#ff4da6",
            lineWidth: 2.5,
            starRadius: 3.4
          });
        } else if (isNine) {
          // Brillo rosita-plateado invitando a tocar el 9
          const pulse = 0.6 + 0.4 * Math.sin(tClock * 2.2);
          drawGlyph(ch, gx, startY, unitW, gh, {
            lineColor: `rgba(255, 160, 212, ${0.65 + 0.3 * pulse})`,
            starCore: "#fff0f8",
            starGlow: "#ff7bc2",
            lineWidth: 1.9,
            starRadius: 2.9
          });
        } else {
          drawGlyph(ch, gx, startY, unitW, gh, {
            lineColor: "rgba(226, 232, 240, 0.72)",
            starCore: "#ffffff",
            starGlow: "#f3c6e2",
            lineWidth: 1.7,
            starRadius: 2.6
          });
        }
      }
    } else if (animPhase === "kass_date") {
      renderTextLine("9 DE AGOSTO DEL 2002", w, h, (ch, idx) => ({
        lineColor: idx === 0 ? "rgba(255, 110, 196, 0.95)" : "rgba(255, 175, 224, 0.76)",
        starCore: "#ffe6f5",
        starGlow: "#ff4da6",
        lineWidth: idx === 0 ? 2.2 : 1.4,
        starRadius: idx === 0 ? 2.8 : 2.0
      }));
    } else if (animPhase === "flipping_16") {
      // Animación donde el 9 se invierte 180° junto al 1 para formar "16" en azul oscuro
      const elapsed = performance.now() - phaseStart;
      const progress = Math.min(1, elapsed / 650);
      const ease = 1 - Math.pow(1 - progress, 3);
      const rot = ease * Math.PI; // 180 grados -> el 9 invertido se convierte en 6

      const pairW = Math.min(w * 0.16, h * 0.44);
      const gh = Math.min(h * 0.68, pairW * 1.55);
      const gap = pairW * 0.32;
      const startX = (w - (pairW * 2 + gap)) / 2;
      const startY = (h - gh) / 2;

      // El "1" en azul oscuro
      drawGlyph("1", startX, startY, pairW, gh, {
        isDarkBlue: true,
        lineWidth: 2.6,
        starRadius: 3.4
      });
      // El "9" girando 180° para convertirse en "6" en azul oscuro
      drawGlyph("9", startX + pairW + gap, startY, pairW, gh, {
        isDarkBlue: true,
        rotation: rot,
        lineWidth: 2.6,
        starRadius: 3.4
      });
    } else if (animPhase === "erick_date") {
      renderTextLine("16 DE ABRIL DEL 2003", w, h, (ch, idx) => {
        if (idx === 0 || idx === 1) {
          return {
            isDarkBlue: true,
            lineWidth: 2.2,
            starRadius: 2.6
          };
        }
        return {
          lineColor: "rgba(25, 48, 108, 0.85)",
          starCore: "#0c2261",
          starGlow: "#e2e8f0",
          lineWidth: 1.5,
          starRadius: 2.1
        };
      });
    }

    requestAnimationFrame(render);
  }

  function advanceConstellation(clientX, clientY) {
    if (animPhase === "turning_pink" || animPhase === "flipping_16") return;

    if (animPhase === "idle_normal") {
      // Si dio clic con puntero en el estado inicial, verificamos si tocó el 9 (con margen generoso)
      if (typeof clientX === "number" && typeof clientY === "number" && nineHitbox) {
        const rect = canvas.getBoundingClientRect();
        const lx = clientX - rect.left;
        const ly = clientY - rect.top;
        const hit =
          lx >= nineHitbox.x - 18 &&
          lx <= nineHitbox.x + nineHitbox.w + 18 &&
          ly >= nineHitbox.y - 18 &&
          ly <= nineHitbox.y + nineHitbox.h + 18;

        if (!hit) {
          hintEl.textContent = "✨ Toca específicamente el número 9 de 19-11-26";
          return;
        }
      }

      // Paso 1: El 9 se hace rosa primero, luego cambia la fecha a 9 de agosto del 2002 y el espacio a rosado
      clearTimeout(phaseTimer);
      animPhase = "turning_pink";
      applyThemeAndClock(1);
      phaseTimer = setTimeout(() => {
        animPhase = "kass_date";
      }, 750);
    } else if (animPhase === "kass_date") {
      // Paso 2: Se invierte el 9 formando un 16 negro y rojo, y cambia a 16 de abril del 2003 + espacio azul rey
      clearTimeout(phaseTimer);
      animPhase = "flipping_16";
      phaseStart = performance.now();
      applyThemeAndClock(2);
      phaseTimer = setTimeout(() => {
        animPhase = "erick_date";
      }, 950);
    } else if (animPhase === "erick_date") {
      // Paso 3: Vuelve todo a la normalidad
      clearTimeout(phaseTimer);
      animPhase = "idle_normal";
      applyThemeAndClock(0);
    }
  }

  stage.addEventListener("click", (e) => {
    advanceConstellation(e.clientX, e.clientY);
  });

  stage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      advanceConstellation();
    }
  });

  window.addEventListener("resize", resize);
  resize();
  render();
}

/* ==========================================================================
   4. NAVE ESPACIAL: RELOJ DIGITAL DE ANIVERSARIOS Y CUMPLEAÑOS
   ========================================================================== */
function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

function getNextBirthdayTarget(month, day, now) {
  let target = new Date(now.getFullYear(), month, day, 0, 0, 0);
  const isToday = now.getMonth() === month && now.getDate() === day;
  if (!isToday && target <= now) {
    target = new Date(now.getFullYear() + 1, month, day, 0, 0, 0);
  }
  return { target, isToday };
}

function formatYearMonthLabel(totalMonths) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "año" : "años"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "mes" : "meses"}`);
  if (parts.length === 0) return "nuestro inicio";
  return parts.join(" y ");
}

function updateDigitalClock() {
  const now = new Date();
  const tagEl = document.getElementById("clock-mode-tag");
  const targetLabelEl = document.getElementById("clock-target-label");
  const daysEl = document.getElementById("cd-days");
  const hrsEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");
  const controlsEl = document.getElementById("clock-controls");

  let diffMs = 0;

  if (appState.constellationMode === 1) {
    // Modo Rosa -> Cumpleaños de Kassandra (9 de Agosto)
    controlsEl.classList.add("hidden-controls");
    tagEl.textContent = "🎂 CUMPLEAÑOS DE KASSANDRA";
    const { target, isToday } = getNextBirthdayTarget(KASS_BIRTHDAY_MONTH, KASS_BIRTHDAY_DAY, now);
    if (isToday) {
      targetLabelEl.textContent = "🎉 ¡Feliz Cumpleaños Kass! (9 de Agosto) 💖";
      diffMs = 0;
    } else {
      targetLabelEl.textContent = "Falta esto para el 9 de Agosto:";
      diffMs = target.getTime() - now.getTime();
    }
  } else if (appState.constellationMode === 2) {
    // Modo Azul Rey -> Cumpleaños de Erick (16 de Abril)
    controlsEl.classList.add("hidden-controls");
    tagEl.textContent = "🎂 CUMPLEAÑOS DE ERICK";
    const { target, isToday } = getNextBirthdayTarget(ERICK_BIRTHDAY_MONTH, ERICK_BIRTHDAY_DAY, now);
    if (isToday) {
      targetLabelEl.textContent = "🎉 ¡Feliz Cumpleaños Erick! (16 de Abril) 💙";
      diffMs = 0;
    } else {
      targetLabelEl.textContent = "Falta esto para el 16 de Abril:";
      diffMs = target.getTime() - now.getTime();
    }
  } else {
    // Modo Normal -> Aniversario (19-11-26)
    controlsEl.classList.remove("hidden-controls");

    if (appState.clockViewMode === "next") {
      tagEl.textContent = "⏳ PRÓXIMO ANIVERSARIO";

      if (now < ANNIVERSARY_START) {
        targetLabelEl.textContent = "Falta esto para nuestro 19-11-26:";
        diffMs = ANNIVERSARY_START.getTime() - now.getTime();
      } else {
        // Calcular el siguiente día 19
        let targetYear = now.getFullYear();
        let targetMonth = now.getMonth();
        let nextTarget = new Date(targetYear, targetMonth, 19, 0, 0, 0);

        if (nextTarget <= now) {
          targetMonth += 1;
          if (targetMonth > 11) {
            targetMonth = 0;
            targetYear += 1;
          }
          nextTarget = new Date(targetYear, targetMonth, 19, 0, 0, 0);
        }

        const totalMonths = (targetYear - 2026) * 12 + (targetMonth - 10);
        const milestoneText = formatYearMonthLabel(totalMonths);

        if (now.getDate() === 19 && totalMonths > 1) {
          const currentMonths = totalMonths - 1;
          targetLabelEl.textContent = `🎉 ¡Hoy ${formatYearMonthLabel(currentMonths)}! • Falta para ${milestoneText}:`;
        } else {
          targetLabelEl.textContent = `Falta esto para ${milestoneText}:`;
        }
        diffMs = nextTarget.getTime() - now.getTime();
      }
    } else {
      tagEl.textContent = "💞 TIEMPO JUNTOS";
      if (now < ANNIVERSARY_START) {
        targetLabelEl.textContent = "Nuestro viaje comienza el 19-11-26 ❤️";
        diffMs = 0;
      } else {
        // Calcular años y meses cumplidos + tiempo transcurrido
        let totalMonths = (now.getFullYear() - 2026) * 12 + (now.getMonth() - 10);
        if (now.getDate() < 19) totalMonths -= 1;
        totalMonths = Math.max(0, totalMonths);

        const elapsedLabel = totalMonths === 0
          ? "Llevamos juntos (Primer mes ❤️):"
          : `Llevamos juntos: ${formatYearMonthLabel(totalMonths)}`;
        targetLabelEl.textContent = elapsedLabel;
        diffMs = now.getTime() - ANNIVERSARY_START.getTime();
      }
    }
  }

  const totalSecs = Math.max(0, Math.floor(diffMs / 1000));
  const days = Math.floor(totalSecs / 86400);
  const hours = Math.floor((totalSecs % 86400) / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;

  daysEl.textContent = pad2(days);
  hrsEl.textContent = pad2(hours);
  minsEl.textContent = pad2(mins);
  secsEl.textContent = pad2(secs);
}

function initSpaceshipClock() {
  const buttons = document.querySelectorAll(".ship-btn[data-clock-mode]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.clockViewMode = btn.dataset.clockMode;
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      updateDigitalClock();
    });
  });

  updateDigitalClock();
  setInterval(updateDigitalClock, 1000);
}

/* ==========================================================================
   5. CORAZÓN 3D ROJO CON "K + E" EN RELIEVE (THREE.JS + ORBITCONTROLS)
   ========================================================================== */
function createLetterKShape() {
  const s = new THREE.Shape();
  // K estilizada (ancho ~0.62, alto ~0.95)
  s.moveTo(0.0, 0.0);
  s.lineTo(0.16, 0.0);
  s.lineTo(0.16, 0.4);
  s.lineTo(0.46, 0.0);
  s.lineTo(0.64, 0.0);
  s.lineTo(0.28, 0.47);
  s.lineTo(0.62, 0.95);
  s.lineTo(0.44, 0.95);
  s.lineTo(0.16, 0.56);
  s.lineTo(0.16, 0.95);
  s.lineTo(0.0, 0.95);
  s.closePath();
  return s;
}

function createPlusShape() {
  const s = new THREE.Shape();
  const arm = 0.14;
  const len = 0.28;
  const cx = 0.28;
  const cy = 0.475;
  s.moveTo(cx - arm / 2, cy - len);
  s.lineTo(cx + arm / 2, cy - len);
  s.lineTo(cx + arm / 2, cy - arm / 2);
  s.lineTo(cx + len, cy - arm / 2);
  s.lineTo(cx + len, cy + arm / 2);
  s.lineTo(cx + arm / 2, cy + arm / 2);
  s.lineTo(cx + arm / 2, cy + len);
  s.lineTo(cx - arm / 2, cy + len);
  s.lineTo(cx - arm / 2, cy + arm / 2);
  s.lineTo(cx - len, cy + arm / 2);
  s.lineTo(cx - len, cy - arm / 2);
  s.lineTo(cx - arm / 2, cy - arm / 2);
  s.closePath();
  return s;
}

function createLetterEShape() {
  const s = new THREE.Shape();
  s.moveTo(0.0, 0.0);
  s.lineTo(0.56, 0.0);
  s.lineTo(0.56, 0.15);
  s.lineTo(0.16, 0.15);
  s.lineTo(0.16, 0.4);
  s.lineTo(0.48, 0.4);
  s.lineTo(0.48, 0.55);
  s.lineTo(0.16, 0.55);
  s.lineTo(0.16, 0.8);
  s.lineTo(0.56, 0.8);
  s.lineTo(0.56, 0.95);
  s.lineTo(0.0, 0.95);
  s.closePath();
  return s;
}

function buildEmbossedKEGroup(material) {
  const group = new THREE.Group();
  const extrudeSettings = {
    depth: 0.16,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025
  };

  const kMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(createLetterKShape(), extrudeSettings), material);
  kMesh.position.set(-0.98, -0.475, 0);

  const plusMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(createPlusShape(), extrudeSettings), material);
  plusMesh.position.set(-0.28, -0.475, 0);

  const eMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(createLetterEShape(), extrudeSettings), material);
  eMesh.position.set(0.38, -0.475, 0);

  group.add(kMesh, plusMesh, eMesh);
  group.scale.set(0.68, 0.68, 0.68);
  return group;
}

function initHeart3D() {
  const container = document.getElementById("heart-3d-container");
  if (!container || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0.15, 5.1);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  container.appendChild(renderer.domElement);

  // Iluminación para resaltar el rojo rubí y el relieve 3D
  const ambient = new THREE.AmbientLight(0xffffff, 0.72);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
  keyLight.position.set(3.5, 4.5, 5.5);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xff79b0, 1.4, 18);
  rimLight.position.set(-4, 2, -3);
  scene.add(rimLight);

  const bottomLight = new THREE.PointLight(0xff3b6b, 0.9, 15);
  bottomLight.position.set(2, -4, 3);
  scene.add(bottomLight);

  // Geometría 3D del corazón rojo
  const heartShape = new THREE.Shape();
  heartShape.moveTo(0, 0.62);
  heartShape.bezierCurveTo(0, 0.96, -0.52, 1.38, -1.08, 1.38);
  heartShape.bezierCurveTo(-1.82, 1.38, -1.86, 0.45, -1.86, 0.45);
  heartShape.bezierCurveTo(-1.86, -0.35, -1.04, -1.02, 0, -1.62);
  heartShape.bezierCurveTo(1.04, -1.02, 1.86, -0.35, 1.86, 0.45);
  heartShape.bezierCurveTo(1.86, 0.45, 1.82, 1.38, 1.08, 1.38);
  heartShape.bezierCurveTo(0.52, 1.38, 0, 0.96, 0, 0.62);

  const heartGeo = new THREE.ExtrudeGeometry(heartShape, {
    depth: 0.54,
    bevelEnabled: true,
    bevelSegments: 10,
    steps: 2,
    bevelSize: 0.26,
    bevelThickness: 0.28
  });
  heartGeo.center();

  const heartMat = new THREE.MeshStandardMaterial({
    color: 0xd90429,
    emissive: 0x3b000a,
    roughness: 0.22,
    metalness: 0.25
  });

  const heartMesh = new THREE.Mesh(heartGeo, heartMat);

  // Relieve "K + E" en la cara frontal y trasera del corazón
  const reliefMat = new THREE.MeshStandardMaterial({
    color: 0xffeff5,
    emissive: 0x420b1f,
    roughness: 0.18,
    metalness: 0.55
  });

  const frontKE = buildEmbossedKEGroup(reliefMat);
  frontKE.position.set(0, 0.05, 0.46);

  const backKE = buildEmbossedKEGroup(reliefMat);
  backKE.position.set(0, 0.05, -0.46);
  backKE.rotation.y = Math.PI;

  const heartGroup = new THREE.Group();
  heartGroup.add(heartMesh, frontKE, backKE);
  scene.add(heartGroup);

  // Partículas estelares orbitando suavemente el corazón (rositas y plateadas)
  const particleGeo = new THREE.BufferGeometry();
  const particleCount = 54;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const rad = 1.65 + Math.random() * 0.75;
    positions[i * 3] = Math.cos(angle) * rad;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 2.2;
    positions[i * 3 + 2] = Math.sin(angle) * rad;
  }
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xffc2e2,
    size: 0.055,
    transparent: true,
    opacity: 0.78
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Escala más compacta para que el corazón 3D siempre se vea completo con margen
  const BASE_HEART_SCALE = 0.66;
  heartGroup.scale.set(BASE_HEART_SCALE, BASE_HEART_SCALE, BASE_HEART_SCALE);

  // OrbitControls (rotar con click en PC o toque táctil en celular)
  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.6;

  function resize() {
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const aspect = rect.width / rect.height;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(rect.width, rect.height);

    // Ajusta automáticamente la distancia de la cámara según el ancho/alto del recuadro
    const vFovRad = (camera.fov * Math.PI) / 180;
    const halfTanV = Math.tan(vFovRad / 2);
    const boundingRadius = 1.95;
    const distV = boundingRadius / halfTanV;
    const distH = boundingRadius / (halfTanV * Math.max(aspect, 0.35));
    const idealDist = Math.max(distV, distH) * 1.18;

    const currentDir = camera.position.clone().normalize();
    if (currentDir.lengthSq() < 0.001) currentDir.set(0, 0.03, 1).normalize();
    camera.position.copy(currentDir.multiplyScalar(idealDist));
    controls.update();
  }

  window.addEventListener("resize", resize);
  resize();

  let pulseT = 0;
  function animate() {
    requestAnimationFrame(animate);
    pulseT += 0.03;
    const beat = BASE_HEART_SCALE * (1 + 0.025 * Math.sin(pulseT * 1.8));
    heartGroup.scale.set(beat, beat, beat);
    particles.rotation.y += 0.003;
    controls.update();
    renderer.render(scene, camera);
  }
  animate();
}

/* ==========================================================================
   6. GALAXIA DE 16 PLANETAS 3D (8 VISIBLES, DESLIZABLE DE 4 EN 4)
   ========================================================================== */
function createPlanetTexture(planet) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d");

  if (planet.theme === "lionking") {
    // Atardecer sabana + sol dorado + roca del rey
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, "#ff9e00");
    g.addColorStop(0.5, "#ff5400");
    g.addColorStop(0.75, "#9b2226");
    g.addColorStop(1, "#3d1308");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 128);

    // Sol grande
    ctx.beginPath();
    ctx.arc(128, 56, 26, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 240, 150, 0.9)";
    ctx.fill();

    // Silueta de la roca del rey
    ctx.fillStyle = "#220901";
    ctx.beginPath();
    ctx.moveTo(0, 128);
    ctx.lineTo(0, 92);
    ctx.lineTo(75, 90);
    ctx.lineTo(130, 68);
    ctx.lineTo(148, 88);
    ctx.lineTo(256, 94);
    ctx.lineTo(256, 128);
    ctx.closePath();
    ctx.fill();
  } else if (planet.theme === "aquarium") {
    // Mundo acuático (pingüinos en polos, islas para capibaras y lémures)
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, "#e0fbfc");
    g.addColorStop(0.18, "#00b4d8");
    g.addColorStop(0.5, "#0077b6");
    g.addColorStop(0.84, "#00b4d8");
    g.addColorStop(1, "#caf0f8");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 128);

    // Islas verdes tropicales
    ctx.fillStyle = "#52b788";
    ctx.beginPath();
    ctx.ellipse(75, 62, 34, 16, 0.2, 0, Math.PI * 2);
    ctx.ellipse(185, 58, 28, 14, -0.25, 0, Math.PI * 2);
    ctx.fill();

    // Burbujas
    ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
    for (let i = 0; i < 16; i++) {
      ctx.beginPath();
      ctx.arc((i * 37) % 256, 28 + ((i * 23) % 72), 2 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (planet.theme === "swanlake") {
    // Lago nocturno azul plateado con reflejos de luna y cisnes
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, "#0b132b");
    g.addColorStop(0.45, "#1c2541");
    g.addColorStop(0.65, "#3a506b");
    g.addColorStop(1, "#5bc0be");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 128);

    // Reflejos de agua perlados
    ctx.strokeStyle = "rgba(240, 248, 255, 0.55)";
    ctx.lineWidth = 2;
    for (let y = 66; y < 116; y += 9) {
      ctx.beginPath();
      ctx.moveTo(30 + (y % 20), y);
      ctx.lineTo(220 - (y % 18), y);
      ctx.stroke();
    }

    // Estrellas plateadas
    ctx.fillStyle = "#ffffff";
    for (let i = 0; i < 18; i++) {
      ctx.fillRect((i * 41) % 250, (i * 19) % 52, 2, 2);
    }
  } else if (planet.theme === "echo") {
    // Cirque du Soleil ECHO: franjas de Gran Carpa blanco, dorado y carmesí romántico
    const stripes = 12;
    for (let i = 0; i < stripes; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#ffffff" : "#d90429";
      ctx.fillRect((i * 256) / stripes, 0, 256 / stripes + 1, 128);
    }
    // Banda ecuatorial dorada
    ctx.fillStyle = "rgba(255, 215, 0, 0.85)";
    ctx.fillRect(0, 54, 256, 20);
  } else if (planet.theme === "christmas_giraffe") {
    // Temática Jirafa Navideña: base dorada con manchas de jirafa, gorro/polos nevados, franja verde pino y luces navideñas
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.16, "#c1121f");
    g.addColorStop(0.28, "#f4c44e");
    g.addColorStop(0.72, "#e9b44c");
    g.addColorStop(0.84, "#1b6b3a");
    g.addColorStop(1, "#f8fafc");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 128);

    // Manchas de jirafa color café cálido en la zona central dorada
    ctx.fillStyle = "#8d491c";
    const spots = [
      [24, 52, 11, 8], [56, 66, 13, 9], [86, 48, 10, 8], [116, 70, 12, 9],
      [148, 50, 13, 8], [178, 68, 11, 9], [210, 52, 12, 8], [238, 66, 10, 8],
      [40, 82, 9, 6], [102, 84, 10, 6], [164, 84, 9, 6], [224, 82, 10, 6]
    ];
    for (const [sx, sy, rx, ry] of spots) {
      ctx.beginPath();
      ctx.ellipse(sx, sy, rx, ry, 0.25, 0, Math.PI * 2);
      ctx.fill();
    }

    // Guirnalda verde pino con lucecitas navideñas (rojas, doradas y blancas)
    ctx.fillStyle = "#14532d";
    ctx.fillRect(0, 28, 256, 7);
    ctx.fillRect(0, 94, 256, 7);
    const lightColors = ["#ff2a54", "#ffe066", "#ffffff", "#38d9a9"];
    for (let i = 0; i < 16; i++) {
      const lx = i * 16 + 8;
      ctx.fillStyle = lightColors[i % lightColors.length];
      ctx.beginPath();
      ctx.arc(lx, 31, 2.5, 0, Math.PI * 2);
      ctx.arc(lx, 97, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Exoplaneta vacío por descubrir (tonos plateados, cuarzo rosa y grafito suave)
    const palettes = [
      ["#3e3848", "#7a6f88"],
      ["#4a3548", "#8f6587"],
      ["#3f434d", "#888f9e"],
      ["#4f3d47", "#9a7d8d"]
    ];
    const [c1, c2] = palettes[(planet.hueIndex || 0) % palettes.length];
    const g = ctx.createLinearGradient(0, 0, 256, 128);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 128);

    // Cráteres sutiles
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.arc(((i * 53 + (planet.id * 17)) % 230) + 12, ((i * 29) % 90) + 18, 6 + (i % 5) * 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function initPlanetsGalaxy() {
  const grid = document.getElementById("planets-grid");
  const viewport = document.getElementById("planets-viewport");
  const upBtn = document.getElementById("scroll-up-btn");
  const downBtn = document.getElementById("scroll-down-btn");

  const planetEntries = [];

  PLANETAS_CITAS.forEach((planet) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `planet-card ${planet.isEmpty ? "planet-empty" : "planet-filled"} ${planet.isNovios ? "planet-novios" : ""}`;
    card.setAttribute("aria-label", planet.fullTitle);

    const canvasWrap = document.createElement("div");
    canvasWrap.className = "planet-canvas-wrap";

    const canvas = document.createElement("canvas");
    canvas.className = "planet-canvas";
    canvas.width = 160;
    canvas.height = 160;

    const emojiTag = document.createElement("span");
    emojiTag.className = "planet-emoji-tag";
    emojiTag.textContent = planet.emoji;

    canvasWrap.appendChild(canvas);
    canvasWrap.appendChild(emojiTag);

    const nameEl = document.createElement("span");
    nameEl.className = "planet-name";
    nameEl.textContent = planet.name;

    card.appendChild(canvasWrap);
    card.appendChild(nameEl);

    if (planet.cardBadge) {
      const badgeEl = document.createElement("span");
      badgeEl.className = "planet-sub-badge";
      badgeEl.textContent = planet.cardBadge;
      card.appendChild(badgeEl);
    }

    card.addEventListener("click", () => openPlanetModal(planet));
    grid.appendChild(card);

    planetEntries.push({
      planet,
      card,
      canvas,
      ctx2d: canvas.getContext("2d")
    });
  });

  // Botones de desplazamiento de 4 en 4 (una fila a la vez)
  function stepScroll(direction) {
    const rowHeight = viewport.clientHeight / 2;
    viewport.scrollBy({ top: direction * rowHeight, behavior: "smooth" });
  }
  upBtn.addEventListener("click", () => stepScroll(-1));
  downBtn.addEventListener("click", () => stepScroll(1));

  if (typeof THREE === "undefined") return;

  // Un solo WebGLRenderer compartido para renderizar todos los planetas 3D sin saturar contextos WebGL
  const size = 160;
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(size, size);
  renderer.setPixelRatio(1);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 20);
  camera.position.set(0, 0.45, 4.55);
  camera.lookAt(0, 0, 0);

  const sphereGeo = new THREE.SphereGeometry(0.8, 28, 22);
  const ringGeo = new THREE.RingGeometry(1.0, 1.24, 40);
  const cubeGeo = new THREE.BoxGeometry(0.22, 0.22, 0.22);

  // Construimos una mini escena 3D ligera por planeta
  planetEntries.forEach((entry) => {
    const pScene = new THREE.Scene();
    const amb = new THREE.AmbientLight(0xffffff, 0.78);
    const dir = new THREE.DirectionalLight(0xffffff, 1.1);
    dir.position.set(2.5, 2.5, 3);
    pScene.add(amb, dir);

    const tex = createPlanetTexture(entry.planet);
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: entry.planet.isEmpty ? 0.85 : 0.48,
      metalness: 0.1
    });

    const sphere = new THREE.Mesh(sphereGeo, mat);
    sphere.rotation.z = 0.15;
    pScene.add(sphere);

    let extraOrbiter = null;

    if (entry.planet.theme === "lionking") {
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffb703,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.58
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2.4;
      pScene.add(ring);
    } else if (entry.planet.theme === "aquarium") {
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x90e0ef,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2.2;
      ring.rotation.y = 0.25;
      pScene.add(ring);
    } else if (entry.planet.theme === "swanlake") {
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2.3;
      ring.rotation.y = -0.22;
      pScene.add(ring);
    } else if (entry.planet.theme === "echo") {
      // Anillo dorado + Cubo blanco luminoso de ECHO orbitando el planeta 4
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffd700,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.78
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2.35;
      pScene.add(ring);

      const cubeMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xff4da6,
        emissiveIntensity: 0.35,
        roughness: 0.2
      });
      extraOrbiter = new THREE.Mesh(cubeGeo, cubeMat);
      pScene.add(extraOrbiter);
    } else if (entry.planet.theme === "christmas_giraffe") {
      // Anillo festivo rojo navideño + esfera dorada brillante orbitando
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xe63946,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.72
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2.3;
      ring.rotation.y = 0.2;
      pScene.add(ring);

      const starGeo = new THREE.OctahedronGeometry(0.16, 0);
      const starMat = new THREE.MeshStandardMaterial({
        color: 0xffd166,
        emissive: 0xffb703,
        emissiveIntensity: 0.55,
        roughness: 0.25
      });
      extraOrbiter = new THREE.Mesh(starGeo, starMat);
      pScene.add(extraOrbiter);
    }

    entry.scene = pScene;
    entry.sphere = sphere;
    entry.extraOrbiter = extraOrbiter;
    entry.phase = entry.planet.id * 0.7;
  });

  function renderVisiblePlanets() {
    requestAnimationFrame(renderVisiblePlanets);
    const vpRect = viewport.getBoundingClientRect();

    for (const entry of planetEntries) {
      const cRect = entry.card.getBoundingClientRect();
      // Solo renderizamos los planetas visibles (o casi visibles) en el viewport actual
      if (cRect.bottom < vpRect.top - 40 || cRect.top > vpRect.bottom + 40) {
        continue;
      }

      entry.phase += 0.016;
      entry.sphere.rotation.y = entry.phase;

      if (entry.extraOrbiter) {
        entry.extraOrbiter.position.set(
          Math.cos(entry.phase * 1.5) * 1.1,
          Math.sin(entry.phase * 2) * 0.2,
          Math.sin(entry.phase * 1.5) * 1.1
        );
        entry.extraOrbiter.rotation.x += 0.03;
        entry.extraOrbiter.rotation.y += 0.03;
      }

      renderer.render(entry.scene, camera);
      entry.ctx2d.clearRect(0, 0, size, size);
      entry.ctx2d.drawImage(renderer.domElement, 0, 0);
    }
  }

  renderVisiblePlanets();
}

/* ==========================================================================
   7. MODAL HOLOGRÁFICO DE CADA PLANETA
   ========================================================================== */
function openPlanetModal(planet) {
  const modal = document.getElementById("planet-modal");
  const badgeEl = document.getElementById("modal-planet-badge");
  const titleEl = document.getElementById("modal-planet-title");
  const bannerEl = document.getElementById("modal-special-banner");
  const listEl = document.getElementById("modal-itinerary");
  const footerEl = document.getElementById("modal-footer-note");

  badgeEl.textContent = `PLANETA #${planet.id} ${planet.emoji}`;
  titleEl.textContent = planet.fullTitle;

  if (planet.specialBanner) {
    bannerEl.textContent = planet.specialBanner;
    bannerEl.classList.remove("hidden");
  } else {
    bannerEl.classList.add("hidden");
  }

  listEl.innerHTML = "";
  if (planet.isEmpty) {
    const li = document.createElement("li");
    li.innerHTML = `<span class="modal-step-num">✨</span><span>Espacio reservado para nuestra cita #${planet.id}</span>`;
    listEl.appendChild(li);
  } else {
    planet.itinerary.forEach((step, idx) => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="modal-step-num">${idx + 1}</span><span>${step}</span>`;
      listEl.appendChild(li);
    });
  }

  footerEl.textContent = planet.footerNote;
  modal.classList.remove("hidden");
}

function initPlanetModal() {
  const modal = document.getElementById("planet-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const backdrop = document.getElementById("modal-backdrop");

  function closeModal() {
    modal.classList.add("hidden");
  }

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });
}

/* ==========================================================================
   8. DETALLE ESPECIAL DE ANIVERSARIO (CADA DÍA 19 / 1ER MES)
   ========================================================================== */
function checkMonthlyAnniversaryBanner() {
  const banner = document.getElementById("anniversary-celebration-banner");
  const titleEl = document.getElementById("celebration-title");
  const textEl = document.getElementById("celebration-text");
  if (!banner) return;

  const now = new Date();
  const isDay19 = now.getDate() === 19 && now >= ANNIVERSARY_START;
  if (!isDay19) return;

  const totalMonths = (now.getFullYear() - 2026) * 12 + (now.getMonth() - 10);
  if (totalMonths < 1) return;

  const milestoneText = formatYearMonthLabel(totalMonths);
  titleEl.textContent = `¡Feliz ${milestoneText} de Novios! 💖`;

  if (totalMonths === 1) {
    textEl.textContent = "Hoy cumplimos nuestro primer mes desde aquel 19-11-26. Te preparé un quiz navideño y un regalo especial en Año 1 → Mes 1 🎄🌷";
  } else {
    textEl.textContent = `Hoy celebramos ${milestoneText} juntos desde el 19-11-26. ¡Gracias por hacer cada día tan especial! ✨`;
  }

  banner.classList.remove("hidden");
}

function initCelebrationBanner() {
  const banner = document.getElementById("anniversary-celebration-banner");
  const closeBtn = document.getElementById("celebration-close-btn");
  const openMonth1Btn = document.getElementById("celebration-open-month1");

  if (!banner) return;
  closeBtn.addEventListener("click", () => banner.classList.add("hidden"));
  openMonth1Btn.addEventListener("click", () => {
    banner.classList.add("hidden");
    openMonth1Experience();
  });
}

/* ==========================================================================
   9. CUADROS DE AÑOS (AÑO 1, 2, 3, ∞ PARA SIEMPRE) Y SUS 12 MESES
   ========================================================================== */
function initYearsAndMonths() {
  const yearButtons = document.querySelectorAll(".year-card[data-year]");
  const yearModal = document.getElementById("year-months-modal");
  const yearClose = document.getElementById("year-modal-close-btn");
  const yearBackdrop = document.getElementById("year-modal-backdrop");
  const yearBadge = document.getElementById("year-modal-badge");
  const yearTitle = document.getElementById("year-modal-title");
  const monthsGrid = document.getElementById("months-grid");
  const yearNote = document.getElementById("year-modal-note");

  const foreverModal = document.getElementById("forever-modal");
  const foreverClose = document.getElementById("forever-modal-close-btn");
  const foreverBackdrop = document.getElementById("forever-modal-backdrop");

  function closeYearModal() {
    yearModal.classList.add("hidden");
  }

  function closeForeverModal() {
    foreverModal.classList.add("hidden");
  }

  function openYearModal(yearNum) {
    yearBadge.textContent = `NUESTRA HISTORIA • AÑO ${yearNum}`;
    yearTitle.textContent = `Año ${yearNum} • 12 Meses`;
    yearNote.textContent = yearNum === 1
      ? "🎄 ¡Toca el Mes 1 para abrir tu sorpresa navideña!"
      : "Próximos recuerdos esperándonos juntos ✨";
    monthsGrid.innerHTML = "";

    for (let m = 1; m <= 12; m++) {
      const tile = document.createElement("button");
      tile.type = "button";
      const isMonth1Unlocked = yearNum === 1 && m === 1;
      tile.className = `month-tile ${isMonth1Unlocked ? "month-unlocked" : "month-locked"}`;

      const numSpan = document.createElement("span");
      numSpan.className = "month-tile-num";
      numSpan.textContent = isMonth1Unlocked ? `🎄 Mes ${m}` : `🔒 Mes ${m}`;

      const statusSpan = document.createElement("span");
      statusSpan.className = "month-tile-status";
      statusSpan.textContent = isMonth1Unlocked ? "¡Abrir sorpresa! ✨" : "Próximamente";

      tile.appendChild(numSpan);
      tile.appendChild(statusSpan);

      tile.addEventListener("click", () => {
        if (isMonth1Unlocked) {
          closeYearModal();
          openMonth1Experience();
        } else {
          yearNote.textContent = `✨ Año ${yearNum} • Mes ${m}: reservado para seguir sumando recuerdos juntos 💖`;
        }
      });

      monthsGrid.appendChild(tile);
    }

    yearModal.classList.remove("hidden");
  }

  yearButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const y = btn.dataset.year;
      if (y === "forever") {
        foreverModal.classList.remove("hidden");
      } else {
        openYearModal(Number(y));
      }
    });
  });

  yearClose.addEventListener("click", closeYearModal);
  yearBackdrop.addEventListener("click", closeYearModal);
  foreverClose.addEventListener("click", closeForeverModal);
  foreverBackdrop.addEventListener("click", closeForeverModal);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!yearModal.classList.contains("hidden")) closeYearModal();
      if (!foreverModal.classList.contains("hidden")) closeForeverModal();
    }
  });
}

/* ==========================================================================
   10. QUIZ NAVIDEÑO DEL MES 1 + RAMO ANIMADO DE TULIPANES (SIN QR NI MÚSICA)
   ========================================================================== */
const MONTH1_QUIZ_QUESTIONS = [
  {
    id: 1,
    badge: "ESFERA #1 • PELÍCULAS",
    question: "¿Qué película NO vimos?",
    options: [
      "Jorge el curioso vs Dioszilla",
      "Dune",
      "El tiburon gigante y el consumidor de shampoo farmeador de aura"
    ],
    correctIndex: 1
  },
  {
    id: 2,
    badge: "ESFERA #2 • MORELIA",
    question: "Animal que SÍ estaba en el zoológico de Morelia:",
    options: [
      "Oso polar (no el de la Coca-Cola)",
      "Unicornio",
      "T-Rex",
      "Rinoceronte"
    ],
    correctIndex: 3
  },
  {
    id: 3,
    badge: "ESFERA #3 • BARCELÓ",
    question: "¿De qué era el postre de Barceló?",
    options: [
      "Perro",
      "Oso polar",
      "Oveja"
    ],
    correctIndex: 2
  },
  {
    id: 4,
    badge: "ESFERA #4 • SOUNDTRACK",
    question: "La canción del momento fue:",
    options: [
      "Rodolfo el reno by Rodolf",
      "Los peces en el rio by fish in lake",
      "Aleluya by jesus",
      "Love is Blind by JK"
    ],
    correctIndex: 3
  }
];

let snowAnimId = null;
let bouquetAnimId = null;
let solvedQuestions = new Set();

function startSnowfall() {
  const canvas = document.getElementById("snow-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let flakes = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    flakes = Array.from({ length: 75 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.2 + Math.random() * 2.8,
      vy: 0.6 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.6,
      pink: i % 4 === 0
    }));
  }

  resize();
  window.addEventListener("resize", resize);

  function loop() {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.y * 0.015) * 0.25;
      if (f.y > h + 6) {
        f.y = -6;
        f.x = Math.random() * w;
      }
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = f.pink ? "rgba(255, 194, 226, 0.78)" : "rgba(255, 255, 255, 0.72)";
      ctx.fill();
    }
    snowAnimId = requestAnimationFrame(loop);
  }

  if (snowAnimId) cancelAnimationFrame(snowAnimId);
  loop();
}

function stopSnowfall() {
  if (snowAnimId) {
    cancelAnimationFrame(snowAnimId);
    snowAnimId = null;
  }
}

function openMonth1Experience() {
  const overlay = document.getElementById("month1-quiz-overlay");
  const quizStage = document.getElementById("month1-quiz-stage");
  const rewardStage = document.getElementById("flower-reward-stage");
  overlay.classList.remove("hidden");
  overlay.setAttribute("aria-hidden", "false");
  quizStage.classList.remove("hidden");
  rewardStage.classList.add("hidden");
  startSnowfall();
}

function closeMonth1Experience() {
  const overlay = document.getElementById("month1-quiz-overlay");
  overlay.classList.add("hidden");
  overlay.setAttribute("aria-hidden", "true");
  stopSnowfall();
  if (bouquetAnimId) {
    cancelAnimationFrame(bouquetAnimId);
    bouquetAnimId = null;
  }
}

function drawTulipHead(ctx, x, y, scale, openAmt, angle, colors) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  // Pétalo trasero central
  ctx.fillStyle = colors.mid;
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(-18, -8, -14, -40, 0, -48);
  ctx.bezierCurveTo(14, -40, 18, -8, 0, 8);
  ctx.fill();

  // Pétalo izquierdo que se abre
  ctx.save();
  ctx.rotate(-0.18 - openAmt * 0.24);
  ctx.fillStyle = colors.main;
  ctx.beginPath();
  ctx.moveTo(-2, 10);
  ctx.bezierCurveTo(-24, -4, -22, -36, -6, -45);
  ctx.bezierCurveTo(4, -30, 8, -4, -2, 10);
  ctx.fill();
  ctx.restore();

  // Pétalo derecho que se abre
  ctx.save();
  ctx.rotate(0.18 + openAmt * 0.24);
  ctx.fillStyle = colors.main;
  ctx.beginPath();
  ctx.moveTo(2, 10);
  ctx.bezierCurveTo(24, -4, 22, -36, 6, -45);
  ctx.bezierCurveTo(-4, -30, -8, -4, 2, 10);
  ctx.fill();
  ctx.restore();

  // Brillo central
  ctx.fillStyle = colors.highlight;
  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.bezierCurveTo(-10, -10, -8, -32, 0, -39);
  ctx.bezierCurveTo(8, -32, 10, -10, 0, 6);
  ctx.fill();

  ctx.restore();
}

function startBloomingBouquet() {
  const canvas = document.getElementById("bouquet-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const baseX = W / 2;
  const baseY = H - 72;

  const palettes = {
    pink: { main: "#ff5ca8", mid: "#e03e8c", highlight: "rgba(255, 225, 240, 0.72)" },
    white: { main: "#fff7fa", mid: "#e2dce4", highlight: "rgba(255, 255, 255, 0.92)" },
    red: { main: "#e63946", mid: "#b01e2b", highlight: "rgba(255, 175, 185, 0.58)" }
  };

  // Ramo de 9 tulipanes (rosas, blancos y rojos)
  const tulips = [
    { tx: baseX - 118, ty: baseY - 190, angle: -0.42, scale: 0.95, color: "pink", delay: 0.0 },
    { tx: baseX + 118, ty: baseY - 188, angle: 0.42, scale: 0.95, color: "white", delay: 0.06 },
    { tx: baseX - 78, ty: baseY - 235, angle: -0.26, scale: 1.02, color: "red", delay: 0.12 },
    { tx: baseX + 78, ty: baseY - 232, angle: 0.26, scale: 1.02, color: "pink", delay: 0.16 },
    { tx: baseX - 38, ty: baseY - 268, angle: -0.11, scale: 1.06, color: "white", delay: 0.2 },
    { tx: baseX + 38, ty: baseY - 266, angle: 0.12, scale: 1.06, color: "red", delay: 0.24 },
    { tx: baseX, ty: baseY - 290, angle: 0.0, scale: 1.12, color: "pink", delay: 0.28 },
    { tx: baseX - 52, ty: baseY - 178, angle: -0.22, scale: 0.92, color: "white", delay: 0.1 },
    { tx: baseX + 52, ty: baseY - 176, angle: 0.22, scale: 0.92, color: "red", delay: 0.14 }
  ];

  const sparkles = Array.from({ length: 28 }, () => ({
    x: baseX + (Math.random() - 0.5) * 320,
    y: baseY - 100 - Math.random() * 250,
    r: 1.5 + Math.random() * 2.5,
    phase: Math.random() * Math.PI * 2,
    speed: 0.03 + Math.random() * 0.04,
    gold: Math.random() > 0.45
  }));

  const startTime = performance.now();
  if (bouquetAnimId) cancelAnimationFrame(bouquetAnimId);

  function frame(now) {
    const elapsedSec = (now - startTime) / 1000;
    const sway = Math.sin(elapsedSec * 1.4) * 0.035;
    ctx.clearRect(0, 0, W, H);

    // Papel de envoltura trasero (estilo floristería rosa y crema)
    const wrapAlpha = Math.min(1, elapsedSec * 1.5);
    ctx.save();
    ctx.globalAlpha = wrapAlpha;
    ctx.fillStyle = "#f7dce8";
    ctx.strokeStyle = "#e8b4cb";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY + 40);
    ctx.lineTo(baseX - 150, baseY - 140);
    ctx.lineTo(baseX - 55, baseY - 185);
    ctx.lineTo(baseX, baseY - 155);
    ctx.lineTo(baseX + 55, baseY - 185);
    ctx.lineTo(baseX + 150, baseY - 140);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Tallos, hojas y cabezas de tulipán
    tulips.forEach((t) => {
      const localP = Math.max(0, Math.min(1, (elapsedSec - t.delay) / 1.4));
      const ease = 1 - Math.pow(1 - localP, 3);
      const curX = baseX + (t.tx - baseX) * ease + Math.sin(elapsedSec * 1.4 + t.delay * 6) * 4 * ease;
      const curY = baseY + (t.ty - baseY) * ease;

      // Tallo curvo
      ctx.strokeStyle = "#2d6a4f";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(baseX, baseY + 12);
      ctx.quadraticCurveTo((baseX + curX) / 2, (baseY + curY) / 2 + 24, curX, curY);
      ctx.stroke();

      // Hoja lateral
      if (ease > 0.35) {
        ctx.save();
        const lx = (baseX + curX) / 2;
        const ly = (baseY + curY) / 2 + 16;
        ctx.translate(lx, ly);
        ctx.rotate(t.angle * 1.3);
        ctx.fillStyle = "#40916c";
        ctx.beginPath();
        ctx.ellipse(0, -18, 9 * ease, 28 * ease, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Cabeza del tulipán floreciendo
      if (ease > 0.2) {
        const bloomP = Math.max(0, Math.min(1, (elapsedSec - t.delay - 0.35) / 1.2));
        drawTulipHead(
          ctx,
          curX,
          curY,
          t.scale * (0.25 + 0.75 * ease),
          bloomP,
          t.angle + sway,
          palettes[t.color]
        );
      }
    });

    // Cono frontal del papel de envoltura
    ctx.save();
    ctx.globalAlpha = wrapAlpha;
    const grad = ctx.createLinearGradient(baseX - 90, baseY - 120, baseX + 90, baseY + 40);
    grad.addColorStop(0, "#fff0f6");
    grad.addColorStop(1, "#f2c6db");
    ctx.fillStyle = grad;
    ctx.strokeStyle = "#e0a5c2";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(baseX - 24, baseY + 46);
    ctx.lineTo(baseX - 116, baseY - 105);
    ctx.quadraticCurveTo(baseX, baseY - 65, baseX + 116, baseY - 105);
    ctx.lineTo(baseX + 24, baseY + 46);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Moño brillante rosa y dorado
    ctx.fillStyle = "#ff4d94";
    ctx.beginPath();
    ctx.ellipse(baseX - 24, baseY - 6, 22, 11, -0.32, 0, Math.PI * 2);
    ctx.ellipse(baseX + 24, baseY - 6, 22, 11, 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffe066";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#ffe066";
    ctx.beginPath();
    ctx.arc(baseX, baseY - 6, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Destellos flotantes
    for (const sp of sparkles) {
      sp.phase += sp.speed;
      const a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(sp.phase));
      ctx.beginPath();
      ctx.arc(sp.x, sp.y + Math.sin(sp.phase) * 5, sp.r, 0, Math.PI * 2);
      ctx.fillStyle = sp.gold
        ? `rgba(255, 224, 102, ${a.toFixed(2)})`
        : `rgba(255, 165, 214, ${a.toFixed(2)})`;
      ctx.fill();
    }

    bouquetAnimId = requestAnimationFrame(frame);
  }

  bouquetAnimId = requestAnimationFrame(frame);
}

function initMonth1Quiz() {
  const backBtn = document.getElementById("month1-back-btn");
  const bouquetBackBtn = document.getElementById("bouquet-back-home-btn");
  const replayBtn = document.getElementById("replay-bouquet-btn");
  const revealBtn = document.getElementById("reveal-bouquet-btn");
  const quizStage = document.getElementById("month1-quiz-stage");
  const rewardStage = document.getElementById("flower-reward-stage");

  const progressPill = document.getElementById("month1-progress-pill");
  const badgeEl = document.getElementById("quiz-card-badge");
  const qTextEl = document.getElementById("quiz-question-text");
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const ornamentBtns = document.querySelectorAll(".ornament-btn[data-q-index]");

  function updateProgress() {
    progressPill.textContent = `${solvedQuestions.size} / ${MONTH1_QUIZ_QUESTIONS.length} Esferas`;
    if (solvedQuestions.size === MONTH1_QUIZ_QUESTIONS.length) {
      revealBtn.classList.remove("hidden");
    }
  }

  function showQuestion(qIndex) {
    const q = MONTH1_QUIZ_QUESTIONS[qIndex];
    if (!q) return;

    ornamentBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.qIndex) === qIndex));
    badgeEl.textContent = q.badge;
    qTextEl.textContent = q.question;
    feedbackEl.textContent = "";
    optionsEl.innerHTML = "";

    q.options.forEach((optText, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.textContent = optText;

      if (solvedQuestions.has(qIndex)) {
        btn.disabled = true;
        if (optIdx === q.correctIndex) btn.classList.add("opt-correct");
      }

      btn.addEventListener("click", () => {
        if (optIdx === q.correctIndex) {
          btn.classList.add("opt-correct");
          feedbackEl.textContent = "";
          solvedQuestions.add(qIndex);

          const orb = document.querySelector(`.ornament-btn[data-q-index="${qIndex}"]`);
          if (orb) {
            orb.classList.add("solved");
            orb.querySelector(".ornament-num").textContent = "✓";
          }

          optionsEl.querySelectorAll(".quiz-option-btn").forEach((b) => (b.disabled = true));
          updateProgress();
        } else {
          btn.classList.remove("opt-wrong");
          void btn.offsetWidth;
          btn.classList.add("opt-wrong");
          feedbackEl.textContent = "";
        }
      });

      optionsEl.appendChild(btn);
    });
  }

  ornamentBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      showQuestion(Number(btn.dataset.qIndex));
    });
  });

  revealBtn.addEventListener("click", () => {
    quizStage.classList.add("hidden");
    rewardStage.classList.remove("hidden");
    startBloomingBouquet();
  });

  replayBtn.addEventListener("click", () => startBloomingBouquet());
  backBtn.addEventListener("click", closeMonth1Experience);
  bouquetBackBtn.addEventListener("click", closeMonth1Experience);

  updateProgress();
}

/* ==========================================================================
   INICIALIZACIÓN GENERAL
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initAirlock();
  initSpaceBackground();
  initStarConstellation();
  initSpaceshipClock();
  initHeart3D();
  initPlanetsGalaxy();
  initPlanetModal();
  initCelebrationBanner();
  initYearsAndMonths();
  initMonth1Quiz();
});
