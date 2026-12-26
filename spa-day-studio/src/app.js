const COLORS = [
  { id: 'bubblegum', name: 'Bubblegum', hex: '#ff6fae' },
  { id: 'coral', name: 'Coral Pop', hex: '#ff7b6b' },
  { id: 'lavender', name: 'Lavender', hex: '#ad8cff' },
  { id: 'teal', name: 'Sea Teal', hex: '#4cc9c0' },
  { id: 'deep-blue', name: 'Deep Blue', hex: '#2142b8' },
  { id: 'dark-silver', name: 'Dark Silver', hex: '#6f7484' },
  { id: 'sunshine', name: 'Sunshine', hex: '#ffc94a' }
];

const GLITTERS = [
  { id: 'none', name: 'No Glitter', color: null },
  { id: 'silver', name: 'Silver Dust', color: '#ffffff' },
  { id: 'gold', name: 'Golden Glow', color: '#ffe38a' },
  { id: 'holo', name: 'Holo Sparkle', color: '#d9f5ff' }
];

const DESIGNS = [
  { id: 'none', name: 'Solid Color' },
  { id: 'hearts', name: 'Tiny Hearts' },
  { id: 'flowers', name: 'Daisy Dots' },
  { id: 'stripes', name: 'Candy Stripes' },
  { id: 'cat', name: 'Kitty Face' }
];

const NAILS = [
  { id: 'thumb', label: 'Thumb', width: 112, height: 144, rotation: -18, fingerClass: 'thumb' },
  { id: 'index', label: 'Index', width: 94, height: 156, rotation: -8, fingerClass: 'index' },
  { id: 'middle', label: 'Middle', width: 96, height: 168, rotation: -2, fingerClass: 'middle' },
  { id: 'ring', label: 'Ring', width: 92, height: 160, rotation: 5, fingerClass: 'ring' },
  { id: 'pinky', label: 'Pinky', width: 82, height: 134, rotation: 12, fingerClass: 'pinky' }
];

const HAIR_TOOLS = [
  { id: 'cut', name: 'Scissor' },
  { id: 'dye', name: 'Dye' },
  { id: 'clip', name: 'Unicorn Clip' }
];

const HAIR_COLORS = [
  { id: 'chestnut', name: 'Chestnut', hex: '#7b4b3a' },
  { id: 'espresso', name: 'Espresso', hex: '#53342b' },
  { id: 'blonde', name: 'Honey Blonde', hex: '#d7ab5e' },
  { id: 'pink', name: 'Pink Pop', hex: '#ef73b3' },
  { id: 'berry-plum', name: 'Berry Plum', hex: '#9e3878' },
  { id: 'teal', name: 'Aqua Glow', hex: '#4cc9c0' }
];

const FASHION_OPTIONS = {
  shoes: [
    { id: 'slippers', name: 'Spa Slippers', color: '#efb3d6' },
    { id: 'none', name: 'Barefoot' },
    { id: 'sneakers', name: 'Sneakers', color: '#ffffff', accent: '#ff6fae' },
    { id: 'heels', name: 'Party Heels', color: '#ff5d97', accent: '#ffd2e4' },
    { id: 'boots', name: 'Tall Boots', color: '#402f69', accent: '#6f7484' }
  ],
  dresses: [
    { id: 'none', name: 'No Dress' },
    { id: 'sun', name: 'Sunny Dress', color: '#ffc94a', accent: '#fff4c8' },
    { id: 'berry', name: 'Berry Dress', color: '#d54579', accent: '#ffd3e2' },
    { id: 'midnight', name: 'Midnight Dress', color: '#2142b8', accent: '#a8b6ff' }
  ],
  pants: [
    { id: 'none', name: 'No Pants' },
    { id: 'jeans', name: 'Blue Jeans', color: '#3d71c9', accent: '#b9d0ff' },
    { id: 'leggings', name: 'Pink Leggings', color: '#de6aa0', accent: '#ffd0e6' },
    { id: 'slacks', name: 'Silver Slacks', color: '#7b8090', accent: '#dde1ea' }
  ],
  shirts: [
    { id: 'none', name: 'No Shirt' },
    { id: 'tee', name: 'Cute Tee', color: '#ffffff', accent: '#ff8bbc' },
    { id: 'blouse', name: 'Soft Blouse', color: '#f9bad6', accent: '#ffffff' },
    { id: 'tank', name: 'Sparkle Tank', color: '#7be2d7', accent: '#f8fffe' },
    { id: 'ellie-sanrio', name: "Ellie's Kitty Tee", color: '#f5efb5', accent: '#fff9d7' },
    { id: 'ellie-lavender', name: "Ellie's Lavender Top", color: '#cdb5f2', accent: '#eee0ff' }
  ],
  sweaters: [
    { id: 'none', name: 'No Sweater' },
    { id: 'cardigan', name: 'Cozy Cardigan', color: '#f3e2bb', accent: '#ffffff' },
    { id: 'hoodie', name: 'Candy Hoodie', color: '#ff7b6b', accent: '#ffd9cf' },
    { id: 'cropped', name: 'Star Sweater', color: '#7d5bdf', accent: '#e5dcff' }
  ],
  bags: [
    { id: 'none', name: 'No Bag' },
    { id: 'purse', name: 'Mini Purse', color: '#ff6fae', accent: '#ffe2ee' },
    { id: 'satchel', name: 'Satchel', color: '#8d643c', accent: '#ead4bf' },
    { id: 'sparkle', name: 'Sparkle Bag', color: '#6f7484', accent: '#ffffff' }
  ]
};

const HAIR_LOCKS = {
  outer: {
    path: (tip) => `M69 63C44 72 39 104 40 132 42 164 17 ${tip - 34} 40 ${tip - 7}
      Q49 ${tip + 2} 61 ${tip}C72 ${tip - 27} 57 168 71 130 77 108 90 78 69 63Z`,
    shine: (tip) => `M56 92C43 120 51 152 42 ${tip - 17}`,
    clipX: 50, clipTop: 121, min: 170, step: 22
  },
  inner: {
    path: (tip) => `M103 50C66 52 51 80 54 115 57 151 45 ${tip - 28} 57 ${tip - 6}
      Q68 ${tip + 6} 83 ${tip - 1}C89 ${tip - 24} 70 156 85 119 97 95 120 75 103 50Z`,
    shine: (tip) => `M81 68C55 95 71 131 62 ${tip - 22}`,
    clipX: 69, clipTop: 103, min: 153, step: 21
  },
  sweep: {
    path: (tip) => `M149 30C123 16 90 27 70 45 49 64 42 91 51 ${tip - 9}
      Q56 ${tip + 1} 65 ${tip}C85 ${tip - 23} 111 ${tip - 24} 133 ${tip - 51} 143 68 156 45 149 30Z`,
    shine: (tip) => `M59 ${tip - 26}Q79 55 124 43M78 ${tip - 24}Q111 ${tip - 30} 132 57`,
    clipX: 92, clipTop: 47, min: 91, step: 8
  },
  center: {
    path: (tip) => `M111 30C142 10 177 12 205 28 224 40 233 61 231 80 209 ${tip} 185 ${tip - 3} 165 ${tip - 20}
      Q149 ${tip - 33} 143 ${tip - 50} 133 72 109 72 101 64 97 53 103 39 111 30Z`,
    shine: (tip) => `M126 34Q174 19 205 47M152 48Q180 ${tip - 21} 210 ${tip - 22}`,
    clipX: 169, clipTop: 40, min: 85, step: 8
  }
};

const BASE_HAIR_SECTIONS = [
  { id: 'left-1', lock: 'outer', length: 238, color: '#75494a', clips: [] },
  { id: 'left-2', lock: 'inner', length: 248, color: '#89554b', clips: [] },
  { id: 'right-3', lock: 'outer', mirrored: true, length: 238, color: '#75494a', clips: [] },
  { id: 'right-2', lock: 'inner', mirrored: true, length: 248, color: '#89554b', clips: [] },
  { id: 'left-3', lock: 'sweep', length: 128, color: '#925b4d', clips: [] },
  { id: 'right-1', lock: 'sweep', mirrored: true, length: 126, color: '#8d554b', clips: [] },
  { id: 'center', lock: 'center', length: 114, color: '#a16755', clips: [] }
];

function cloneHairSections() {
  return BASE_HAIR_SECTIONS.map((section) => ({
    ...section,
    clips: section.clips.map((clip) => ({ ...clip }))
  }));
}

const state = {
  currentActivity: null,
  selectedColor: COLORS[0],
  selectedGlitter: GLITTERS[0],
  selectedDesign: DESIGNS[0],
  selectedHairTool: HAIR_TOOLS[0],
  selectedHairColor: HAIR_COLORS[0],
  hairSections: cloneHairSections(),
  fashion: {
    shoes: 'slippers',
    dresses: 'none',
    pants: 'none',
    shirts: 'none',
    sweaters: 'none',
    bags: 'none'
  }
};

const nailContexts = new Map();
const activePointers = new Map();

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const value = Number.parseInt(clean, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255
  };
}

function rgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function nailPath(ctx, width, height) {
  const left = width * 0.16;
  const right = width * 0.84;
  const top = height * 0.08;
  const bottom = height * 0.94;
  const radius = width * 0.28;

  ctx.beginPath();
  ctx.moveTo(left, bottom);
  ctx.lineTo(left, top + radius);
  ctx.quadraticCurveTo(left, top, width / 2, top);
  ctx.quadraticCurveTo(right, top, right, top + radius);
  ctx.lineTo(right, bottom);
  ctx.quadraticCurveTo(width / 2, height * 1.02, left, bottom);
  ctx.closePath();
}

function paintStroke(meta, x, y) {
  const { ctx, canvas } = meta;
  const radius = Math.max(canvas.width * 0.12, 16);

  ctx.save();
  nailPath(ctx, canvas.width, canvas.height);
  ctx.clip();

  ctx.fillStyle = rgba(state.selectedColor.hex, 0.34);
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  if (state.selectedGlitter.color) {
    ctx.fillStyle = rgba(state.selectedGlitter.color, 0.6);
    for (let i = 0; i < 9; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * radius * 0.85;
      const size = 1 + Math.random() * 2.5;
      ctx.beginPath();
      ctx.arc(x + Math.cos(angle) * distance, y + Math.sin(angle) * distance, size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  applyDesignStroke(ctx, x, y, radius);
  ctx.restore();
}

function applyDesignStroke(ctx, x, y, radius) {
  const accent = state.selectedGlitter.color || '#fff7ef';
  ctx.strokeStyle = rgba(accent, 0.75);
  ctx.fillStyle = rgba(accent, 0.88);
  ctx.lineWidth = 2;

  if (state.selectedDesign.id === 'hearts') {
    drawHeart(ctx, x + radius * 0.12, y - radius * 0.05, radius * 0.24);
  } else if (state.selectedDesign.id === 'flowers') {
    drawFlower(ctx, x, y, radius * 0.24, accent);
  } else if (state.selectedDesign.id === 'stripes') {
    for (let i = -1; i <= 1; i += 1) {
      ctx.beginPath();
      ctx.moveTo(x - radius * 0.7 + i * 8, y + radius * 0.55);
      ctx.lineTo(x + radius * 0.7 + i * 8, y - radius * 0.55);
      ctx.stroke();
    }
  } else if (state.selectedDesign.id === 'cat') {
    drawCatFace(ctx, x, y, radius * 0.34, accent);
  }
}

function drawHeart(ctx, x, y, size) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + size);
  ctx.bezierCurveTo(x - size * 1.6, y - size * 0.3, x - size * 0.7, y - size * 1.4, x, y - size * 0.6);
  ctx.bezierCurveTo(x + size * 0.7, y - size * 1.4, x + size * 1.6, y - size * 0.3, x, y + size);
  ctx.fill();
  ctx.restore();
}

function drawFlower(ctx, x, y, size, centerColor) {
  for (let i = 0; i < 5; i += 1) {
    const angle = (Math.PI * 2 * i) / 5;
    const px = x + Math.cos(angle) * size * 1.3;
    const py = y + Math.sin(angle) * size * 1.3;
    ctx.beginPath();
    ctx.arc(px, py, size * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = rgba(centerColor === '#fff7ef' ? '#ffd766' : '#fff7ef', 0.95);
  ctx.beginPath();
  ctx.arc(x, y, size * 0.55, 0, Math.PI * 2);
  ctx.fill();
}

function drawCatFace(ctx, x, y, size, accent) {
  ctx.save();

  const faceColor = rgba(accent, 0.95);
  const detailColor = 'rgba(61, 32, 49, 0.9)';
  const blushColor = 'rgba(255, 255, 255, 0.55)';

  ctx.fillStyle = faceColor;
  ctx.beginPath();
  ctx.moveTo(x - size * 0.84, y - size * 0.48);
  ctx.lineTo(x - size * 0.38, y - size * 1.2);
  ctx.lineTo(x - size * 0.02, y - size * 0.5);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(x + size * 0.84, y - size * 0.48);
  ctx.lineTo(x + size * 0.38, y - size * 1.2);
  ctx.lineTo(x + size * 0.02, y - size * 0.5);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(x, y + size * 0.05, size * 1.02, size * 0.92, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.52)';
  ctx.lineWidth = Math.max(1, size * 0.08);
  ctx.beginPath();
  ctx.ellipse(x, y + size * 0.05, size * 1.02, size * 0.92, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = blushColor;
  ctx.beginPath();
  ctx.ellipse(x - size * 0.34, y + size * 0.12, size * 0.2, size * 0.14, -0.3, 0, Math.PI * 2);
  ctx.ellipse(x + size * 0.34, y + size * 0.12, size * 0.2, size * 0.14, 0.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = detailColor;
  ctx.beginPath();
  ctx.ellipse(x - size * 0.3, y - size * 0.04, size * 0.12, size * 0.16, 0, 0, Math.PI * 2);
  ctx.ellipse(x + size * 0.3, y - size * 0.04, size * 0.12, size * 0.16, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.beginPath();
  ctx.arc(x - size * 0.26, y - size * 0.1, size * 0.04, 0, Math.PI * 2);
  ctx.arc(x + size * 0.26, y - size * 0.1, size * 0.04, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ff8ca9';
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.16);
  ctx.lineTo(x - size * 0.13, y + size * 0.34);
  ctx.lineTo(x + size * 0.13, y + size * 0.34);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = detailColor;
  ctx.lineWidth = Math.max(1, size * 0.08);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.34);
  ctx.quadraticCurveTo(x - size * 0.18, y + size * 0.52, x - size * 0.3, y + size * 0.42);
  ctx.moveTo(x, y + size * 0.34);
  ctx.quadraticCurveTo(x + size * 0.18, y + size * 0.52, x + size * 0.3, y + size * 0.42);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(61, 32, 49, 0.72)';
  ctx.lineWidth = Math.max(0.8, size * 0.06);
  for (const side of [-1, 1]) {
    for (const whisker of [-0.02, 0.18, 0.38]) {
      ctx.beginPath();
      ctx.moveTo(x + side * size * 0.16, y + size * whisker);
      ctx.lineTo(x + side * size * 0.82, y + size * (whisker - 0.08));
      ctx.stroke();
    }
  }

  ctx.restore();
}

function drawBaseNail(meta) {
  const { ctx, canvas } = meta;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  nailPath(ctx, canvas.width, canvas.height);
  ctx.fillStyle = '#fff8fb';
  ctx.shadowColor = 'rgba(86, 39, 62, 0.18)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 6;
  ctx.fill();
  ctx.restore();

  ctx.save();
  nailPath(ctx, canvas.width, canvas.height);
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.beginPath();
  ctx.ellipse(canvas.width * 0.38, canvas.height * 0.28, canvas.width * 0.11, canvas.height * 0.09, -0.45, 0, Math.PI * 2);
  ctx.fill();
}

function createNailCanvas(nailConfig) {
  const finger = document.createElement('button');
  finger.type = 'button';
  finger.className = `finger ${nailConfig.fingerClass}`;
  finger.innerHTML = `
    <div class="finger-shape">
      <canvas width="${nailConfig.width}" height="${nailConfig.height}" style="--rotation:${nailConfig.rotation}deg"></canvas>
    </div>
    <span class="finger-label">${nailConfig.label}</span>
  `;

  const canvas = finger.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const meta = { nail: finger, canvas, ctx, config: nailConfig };
  nailContexts.set(nailConfig.id, meta);
  drawBaseNail(meta);

  const startPaint = (event) => {
    event.preventDefault();
    finger.classList.add('painting');
    activePointers.set(event.pointerId, nailConfig.id);
    canvas.setPointerCapture(event.pointerId);
    paintAtPointer(event, meta);
  };

  const movePaint = (event) => {
    if (activePointers.get(event.pointerId) !== nailConfig.id) return;
    paintAtPointer(event, meta);
  };

  const stopPaint = (event) => {
    if (activePointers.get(event.pointerId) !== nailConfig.id) return;
    activePointers.delete(event.pointerId);
    finger.classList.remove('painting');
    if (canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }
  };

  canvas.addEventListener('pointerdown', startPaint);
  canvas.addEventListener('pointermove', movePaint);
  canvas.addEventListener('pointerup', stopPaint);
  canvas.addEventListener('pointercancel', stopPaint);

  return finger;
}

function paintAtPointer(event, meta) {
  const rect = meta.canvas.getBoundingClientRect();
  const scaleX = meta.canvas.width / rect.width;
  const scaleY = meta.canvas.height / rect.height;
  const x = (event.clientX - rect.left) * scaleX;
  const y = (event.clientY - rect.top) * scaleY;
  paintStroke(meta, x, y);
}

function renderOptions(containerId, options, selectedId, onSelect, swatchKey) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';

  options.forEach((option) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `option-card ${option.id === selectedId ? 'selected' : ''}`;
    button.innerHTML = `
      ${swatchKey ? `<span class="swatch" style="--swatch:${option[swatchKey] || '#f3d8ea'}"></span>` : ''}
      <span>${option.name}</span>
    `;
    button.addEventListener('click', () => onSelect(option.id));
    container.appendChild(button);
  });
}

function setSelectedColor(colorId) {
  state.selectedColor = COLORS.find((color) => color.id === colorId) || COLORS[0];
  renderControls();
  renderStatus();
}

function setSelectedGlitter(glitterId) {
  state.selectedGlitter = GLITTERS.find((glitter) => glitter.id === glitterId) || GLITTERS[0];
  renderControls();
  renderStatus();
}

function setSelectedDesign(designId) {
  state.selectedDesign = DESIGNS.find((design) => design.id === designId) || DESIGNS[0];
  renderControls();
  renderStatus();
}

function renderControls() {
  renderOptions('colorOptions', COLORS, state.selectedColor.id, setSelectedColor, 'hex');
  renderOptions('glitterOptions', GLITTERS, state.selectedGlitter.id, setSelectedGlitter, 'color');
  renderOptions('designOptions', DESIGNS, state.selectedDesign.id, setSelectedDesign);
}

function renderStatus() {
  const polishStatus = document.getElementById('polishStatus');
  polishStatus.textContent = `${state.selectedColor.name} polish, ${state.selectedGlitter.name.toLowerCase()}, ${state.selectedDesign.name.toLowerCase()}. Drag over a nail to paint.`;
}

function renderHairStatus() {
  const hairStatus = document.getElementById('hairStatus');
  if (!hairStatus) return;

  const tool = state.selectedHairTool.name.toLowerCase();
  const color = state.selectedHairColor.name.toLowerCase();
  const clipCount = state.hairSections.reduce((total, section) => total + section.clips.length, 0);
  const message = {
    cut: 'Click a hair section to snip it shorter.',
    dye: `Click a hair section to dye it ${color}.`,
    clip: `Click a hair section to add unicorn clips anywhere you want. ${clipCount} clips placed.`
  }[state.selectedHairTool.id];

  hairStatus.textContent = `${state.selectedHairTool.name} selected. ${message}`;
}

function setSelectedHairTool(toolId) {
  state.selectedHairTool = HAIR_TOOLS.find((tool) => tool.id === toolId) || HAIR_TOOLS[0];
  renderHairControls();
  renderHairStatus();
}

function setSelectedHairColor(colorId) {
  state.selectedHairColor = HAIR_COLORS.find((color) => color.id === colorId) || HAIR_COLORS[0];
  renderHairControls();
  renderHairStatus();
}

function renderHairControls() {
  renderOptions('hairToolOptions', HAIR_TOOLS, state.selectedHairTool.id, setSelectedHairTool);
  renderOptions('hairColorOptions', HAIR_COLORS, state.selectedHairColor.id, setSelectedHairColor, 'hex');
}

function setFashionOption(category, optionId) {
  state.fashion[category] = optionId;
  renderFashionControls();
  renderFashionDoll();
  renderFashionStatus();
}

function renderFashionControls() {
  renderOptions('fashionShoesOptions', FASHION_OPTIONS.shoes, state.fashion.shoes, (id) => setFashionOption('shoes', id), 'color');
  renderOptions('fashionDressOptions', FASHION_OPTIONS.dresses, state.fashion.dresses, (id) => setFashionOption('dresses', id), 'color');
  renderOptions('fashionPantsOptions', FASHION_OPTIONS.pants, state.fashion.pants, (id) => setFashionOption('pants', id), 'color');
  renderOptions('fashionShirtOptions', FASHION_OPTIONS.shirts, state.fashion.shirts, (id) => setFashionOption('shirts', id), 'color');
  renderOptions('fashionSweaterOptions', FASHION_OPTIONS.sweaters, state.fashion.sweaters, (id) => setFashionOption('sweaters', id), 'color');
  renderOptions('fashionBagOptions', FASHION_OPTIONS.bags, state.fashion.bags, (id) => setFashionOption('bags', id), 'color');
}

function optionById(category, id) {
  return FASHION_OPTIONS[category].find((option) => option.id === id) || FASHION_OPTIONS[category][0];
}

function styleLayer(node, option, text = '') {
  if (!node) return;
  const hidden = option.id === 'none';
  node.classList.toggle('hidden', hidden);
  node.textContent = hidden ? '' : text;
  node.dataset.optionId = option.id;
  if (hidden) return;
  node.style.setProperty('--piece', option.color || '#ffffff');
  node.style.setProperty('--piece-accent', option.accent || option.color || '#ffffff');
}

function renderFashionDoll() {
  const dress = optionById('dresses', state.fashion.dresses);
  const shirt = optionById('shirts', state.fashion.shirts);
  const sweater = optionById('sweaters', state.fashion.sweaters);
  const pants = optionById('pants', state.fashion.pants);
  const shoes = optionById('shoes', state.fashion.shoes);
  const bag = optionById('bags', state.fashion.bags);

  styleLayer(document.getElementById('fashionDressLayer'), dress);
  styleLayer(document.getElementById('fashionShirtLayer'), shirt);
  styleLayer(document.getElementById('fashionSweaterLayer'), sweater, '★');
  styleLayer(document.getElementById('fashionPantsLayer'), pants);
  const doll = document.getElementById('fashionDoll');
  doll.classList.toggle('has-outfit', [dress, shirt, sweater].some((item) => item.id !== 'none'));
  doll.classList.toggle('has-bottom', dress.id !== 'none' || pants.id !== 'none');
  doll.classList.toggle('has-slippers', shoes.id === 'slippers');
  styleLayer(document.getElementById('fashionShoesLayer'), shoes.id === 'slippers' ? optionById('shoes', 'none') : shoes);
  styleLayer(document.getElementById('fashionBagLayer'), bag, bag.id === 'sparkle' ? '✦' : '');
}

function renderFashionStatus() {
  const fashionStatus = document.getElementById('fashionStatus');
  if (!fashionStatus) return;

  const parts = [
    optionById('shoes', state.fashion.shoes).name,
    optionById('dresses', state.fashion.dresses).name,
    optionById('pants', state.fashion.pants).name,
    optionById('shirts', state.fashion.shirts).name,
    optionById('sweaters', state.fashion.sweaters).name,
    optionById('bags', state.fashion.bags).name
  ];
  fashionStatus.textContent = `Current look: ${parts.join(', ')}.`;
}

function resetFashion() {
  state.fashion = {
    shoes: 'slippers',
    dresses: 'none',
    pants: 'none',
    shirts: 'none',
    sweaters: 'none',
    bags: 'none'
  };
  renderFashionControls();
  renderFashionDoll();
  renderFashionStatus();
}

function createHairSection(section) {
  const lock = HAIR_LOCKS[section.lock];
  const strand = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  const gradientId = `hair-lock-${section.id}`;
  strand.classList.add('hair-section');
  strand.setAttribute('role', 'button');
  strand.setAttribute('tabindex', '0');
  strand.setAttribute('aria-label', `${section.id} hair section`);
  strand.style.setProperty('--hair-color', section.color);
  if (section.mirrored) strand.setAttribute('transform', 'translate(320 0) scale(-1 1)');

  const clips = section.clips.map((clip) => {
    const x = lock.clipX + (clip.x - 50) * 0.45;
    const y = lock.clipTop + (section.length - lock.clipTop - 15) * clip.y / 100;
    const glyph = section.mirrored ? 'scale(-1 1)' : '';
    return `<g class="hair-clip" transform="translate(${x} ${y})">
      <rect x="-12" y="-9" width="24" height="18" rx="8" fill="${clip.color}" stroke="#fff1fa" stroke-width="1.5"/>
      <text text-anchor="middle" y="4.5" font-size="12" transform="${glyph}">🦄</text>
    </g>`;
  });

  strand.innerHTML = `
    <defs><linearGradient id="${gradientId}" x1=".14" y1="0" x2=".78" y2="1">
      <stop stop-color="color-mix(in srgb, ${section.color}, #ffddbd 35%)"/>
      <stop offset=".52" stop-color="${section.color}"/>
      <stop offset="1" stop-color="color-mix(in srgb, ${section.color}, #39283b 32%)"/>
    </linearGradient></defs>
    <path class="hair-lock" d="${lock.path(section.length)}" fill="url(#${gradientId})"/>
    <path class="hair-shine" d="${lock.shine(section.length)}"/>
    ${clips.join('')}
  `;
  strand.addEventListener('click', () => applyHairTool(section.id));
  strand.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    applyHairTool(section.id);
    document.querySelector(`[aria-label="${section.id} hair section"]`).focus();
  });
  return strand;
}

function renderHairSections() {
  const back = document.getElementById('hairSections');
  const bangs = document.getElementById('hairBangs');
  back.replaceChildren();
  bangs.replaceChildren();
  state.hairSections.forEach((section) => {
    const layer = section.lock === 'inner' || section.lock === 'outer' ? back : bangs;
    layer.append(createHairSection(section));
  });
}

function applyHairTool(sectionId) {
  state.hairSections = state.hairSections.map((section) => {
    if (section.id !== sectionId) return section;

    if (state.selectedHairTool.id === 'cut') {
      const { min, step } = HAIR_LOCKS[section.lock];
      return { ...section, length: Math.max(min, section.length - step) };
    }

    if (state.selectedHairTool.id === 'dye') {
      return { ...section, color: state.selectedHairColor.hex };
    }

    if (state.selectedHairTool.id === 'clip') {
      const nextIndex = section.clips.length;
      const xPositions = [30, 50, 70, 38, 62];
      const yPositions = [18, 30, 42, 55, 68];
      return {
        ...section,
        clips: [
          ...section.clips,
          {
            color: state.selectedHairColor.hex,
            x: xPositions[nextIndex % xPositions.length],
            y: yPositions[nextIndex % yPositions.length]
          }
        ]
      };
    }

    return section;
  });

  renderHairSections();
  renderHairStatus();
}

function resetHair() {
  state.hairSections = cloneHairSections();
  renderHairSections();
  renderHairStatus();
}

function syncSidebar() {
  const nailPanel = document.getElementById('nailToolPanel');
  const hairPanel = document.getElementById('hairToolPanel');
  const fashionPanel = document.getElementById('fashionToolPanel');
  const makeupPanel = document.getElementById('makeupToolPanel');
  const title = document.getElementById('sidebarTitle');
  const copy = document.getElementById('sidebarCopy');

  const isNails = state.currentActivity === 'nails';
  const isHair = state.currentActivity === 'hair';
  const isFashion = state.currentActivity === 'fashion';
  const isMakeup = state.currentActivity === 'makeup';

  nailPanel.hidden = !isNails;
  hairPanel.hidden = !isHair;
  fashionPanel.hidden = !isFashion;
  makeupPanel.hidden = !isMakeup;

  if (isNails) {
    title.textContent = 'Create a polished manicure.';
    copy.textContent = 'Choose a color, add glitter or a cute design, then drag over the nails to paint them on.';
  } else if (isHair) {
    title.textContent = 'Give the doll a spa salon hairstyle.';
    copy.textContent = 'Use the scissor to cut, dye for color changes, and unicorn clips to decorate different sections.';
  } else if (isFashion) {
    title.textContent = 'Build a full fashion look.';
    copy.textContent = 'Choose shoes, dresses, pants, shirts, sweaters, and bags to style the whole outfit.';
  } else if (isMakeup) {
    title.textContent = 'Makeup Studio';
    copy.textContent = 'Pick a tool and a color, then drag across the face. Brush sparkles on top to add shine.';
  } else {
    title.textContent = 'Pick a spa activity and start pampering.';
    copy.textContent = 'Style the doll with nails, hair, fashion, or makeup.';
  }
}

function openActivity(activityId) {
  state.currentActivity = activityId;
  document.getElementById('activityMenu').hidden = true;
  document.getElementById('nailStudio').hidden = activityId !== 'nails';
  document.getElementById('hairStudio').hidden = activityId !== 'hair';
  document.getElementById('fashionStudio').hidden = activityId !== 'fashion';
  document.getElementById('makeupStudio').hidden = activityId !== 'makeup';
  document.getElementById('backButton').hidden = false;
  document.getElementById('screenLabel').textContent = {
    nails: 'Nail Studio', hair: 'Hair Salon', fashion: 'Fashion Closet', makeup: 'Makeup Studio'
  }[activityId];
  syncSidebar();
  if (activityId === 'hair') {
    renderHairStatus();
  } else if (activityId === 'fashion') {
    renderFashionStatus();
  } else if (activityId === 'nails') {
    renderStatus();
  }
}

function goBack() {
  state.currentActivity = null;
  document.getElementById('activityMenu').hidden = false;
  document.getElementById('nailStudio').hidden = true;
  document.getElementById('hairStudio').hidden = true;
  document.getElementById('fashionStudio').hidden = true;
  document.getElementById('makeupStudio').hidden = true;
  document.getElementById('backButton').hidden = true;
  document.getElementById('screenLabel').textContent = 'Choose a Spa Stop';
  syncSidebar();
}

function resetNails() {
  nailContexts.forEach((meta) => drawBaseNail(meta));
}

function fillAllNails() {
  nailContexts.forEach((meta) => {
    for (let i = 0; i < 26; i += 1) {
      const x = meta.canvas.width * (0.28 + Math.random() * 0.44);
      const y = meta.canvas.height * (0.16 + Math.random() * 0.68);
      paintStroke(meta, x, y);
    }
  });
}

function boot() {
  const nailBoard = document.getElementById('nailBoard');
  const hairSections = document.getElementById('hairSections');
  NAILS.forEach((nail) => nailBoard.appendChild(createNailCanvas(nail)));
  if (hairSections) {
    renderHairSections();
  }

  document.getElementById('startNails').addEventListener('click', () => openActivity('nails'));
  document.getElementById('startHair').addEventListener('click', () => openActivity('hair'));
  document.getElementById('startFashion').addEventListener('click', () => openActivity('fashion'));
  document.getElementById('startMakeup').addEventListener('click', () => openActivity('makeup'));
  document.getElementById('backButton').addEventListener('click', goBack);
  document.getElementById('resetButton').addEventListener('click', resetNails);
  document.getElementById('fillButton').addEventListener('click', fillAllNails);
  document.getElementById('resetHairButton').addEventListener('click', resetHair);
  document.getElementById('resetFashionButton').addEventListener('click', resetFashion);

  renderControls();
  renderHairControls();
  renderFashionControls();
  renderFashionDoll();
  setupMakeup();
  syncSidebar();
  renderStatus();
  renderHairStatus();
  renderFashionStatus();
}

boot();
