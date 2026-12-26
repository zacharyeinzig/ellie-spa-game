const MAKEUP_TOOLS = [
  { id: 'mascara', name: 'Mascara', area: 'eye', target: 'either eye', brushPoint: [138, 99] },
  { id: 'eyeshadow', name: 'Eye Shadow', area: 'eye', target: 'either eye', brushPoint: [160, 95] },
  { id: 'blush', name: 'Blush', area: 'cheek', target: 'either cheek', brushPoint: [160, 125] },
  { id: 'lipstick', name: 'Lipstick', area: 'lips', target: 'the lips', brushPoint: [160, 125] },
  { id: 'eyeliner', name: 'Eyeliner', area: 'eye', target: 'either eye', brushPoint: [160, 117] }
];

const MAKEUP_COLORS = [
  { id: 'pink', name: 'Kitten Tongue Pink', hex: '#ed7ea1' },
  { id: 'cherry-red', name: 'Cherry Red', hex: '#d51f46' },
  { id: 'lavender', name: 'Lavender', hex: '#b49aeb' },
  { id: 'tan', name: 'Tan', hex: '#b58058' },
  { id: 'black', name: 'Midnight Sky Black', hex: '#202233' }
];

const MAKEUP_SPARKLES = [
  { id: 'clear', name: 'Clear Sparkles', hex: '#fffaf4' },
  { id: 'pink', name: 'Pale Pink Sparkles', hex: '#ffd3e8' },
  { id: 'gold', name: 'Gold Sparkles', hex: '#ffd05a' },
  { id: 'none', name: 'Remove Sparkles' }
];

const MAKEUP_WIDTH = 320;
const MAKEUP_HEIGHT = 250;
const MAKEUP_BRUSH_WIDTH = 52;
const SPARKLE_SPACING = 5;
const SPARKLE_ERASER_WIDTH = 72;

function createMakeupMasks() {
  const eye = new Path2D('M 28 151 C 85 96 234 99 292 155 C 242 203 80 206 28 151 Z');
  const eyeliner = new Path2D(eye);
  eyeliner.addPath(new Path2D('M 38 152 C 94 108 226 110 282 155 C 230 194 88 197 38 152 Z'));

  const mascara = new Path2D();
  // Each lash begins at the lid and curves away from the eye.
  const lashes = [
    [35, 145, 10, 108], [54, 132, 26, 88], [80, 122, 56, 79],
    [108, 115, 92, 75], [138, 112, 126, 77], [169, 112, 164, 81],
    [200, 115, 199, 86], [229, 121, 234, 95], [255, 131, 264, 110],
    [276, 143, 282, 125], [288, 152, 296, 139],
    [47, 166, 35, 180], [76, 179, 65, 195], [110, 187, 103, 204],
    [148, 191, 145, 205], [186, 191, 188, 204], [223, 186, 229, 199],
    [255, 176, 264, 187], [278, 166, 287, 174]
  ];
  for (const [x, y, tipX, tipY] of lashes) {
    const middleY = (y + tipY) / 2;
    mascara.moveTo(x - 4, y);
    mascara.quadraticCurveTo(x - 5, middleY, tipX, tipY);
    mascara.quadraticCurveTo(x + 3, middleY, x + 4, y);
    mascara.closePath();
  }

  const blush = new Path2D();
  blush.ellipse(160, 125, 151, 112, 0, 0, Math.PI * 2);
  return {
    eye,
    mascara: { path: mascara, base: '#58323a' },
    eyeliner: { path: eyeliner, base: '#764744', rule: 'evenodd' },
    eyeshadow: {
      path: new Path2D('M 28 151 C 57 98 112 76 168 79 C 231 81 274 112 292 155 C 234 99 85 96 28 151 Z'),
      base: '#edb29d'
    },
    blush: { path: blush, base: '#eda19b' },
    lipstick: {
      path: new Path2D('M 24 113 C 76 108 96 78 125 78 Q 144 78 160 92 Q 176 78 195 78 C 224 78 244 108 296 113 C 242 136 219 180 160 180 C 101 180 78 136 24 113 Z'),
      base: '#ce797d'
    }
  };
}

function drawMakeupEye(canvas, opening) {
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.clip(opening);
  ctx.fillStyle = '#fff9f5';
  ctx.fillRect(0, 0, MAKEUP_WIDTH, MAKEUP_HEIGHT);

  const iris = ctx.createRadialGradient(160, 146, 16, 160, 146, 42);
  iris.addColorStop(0, '#8d5749');
  iris.addColorStop(0.76, '#b78063');
  iris.addColorStop(1, '#62404a');
  for (const [x, y, radius, fill] of [
    [160, 146, 42, iris],
    [160, 146, 21, '#3f2734'],
    [150, 134, 8, '#fffaf7']
  ]) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  ctx.restore();
}

function createMakeupLayer(node, mask) {
  function addSurface() {
    const canvas = document.createElement('canvas');
    canvas.width = MAKEUP_WIDTH;
    canvas.height = MAKEUP_HEIGHT;
    node.append(canvas);
    return canvas.getContext('2d');
  }

  const pigment = addSurface();
  const glitter = addSurface();
  const reset = () => {
    pigment.clearRect(0, 0, MAKEUP_WIDTH, MAKEUP_HEIGHT);
    pigment.save();
    pigment.clip(mask.path, mask.rule);
    pigment.fillStyle = mask.base;
    pigment.fillRect(0, 0, MAKEUP_WIDTH, MAKEUP_HEIGHT);
    pigment.restore();
    glitter.clearRect(0, 0, MAKEUP_WIDTH, MAKEUP_HEIGHT);
  };
  reset();
  return { pigment, glitter, mask, reset };
}

function drawMakeupStroke(ctx, from, to, color, width = MAKEUP_BRUSH_WIDTH) {
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  ctx.lineWidth = width;
  ctx.beginPath();
  if (from.x === to.x && from.y === to.y) {
    ctx.arc(to.x, to.y, width / 2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  }
}

function brushBlush(ctx, from, to, color) {
  const radius = 34;
  const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / 8));
  for (let step = 1; step <= steps; step++) {
    const x = from.x + (to.x - from.x) * step / steps;
    const y = from.y + (to.y - from.y) * step / steps;
    const tint = ctx.createRadialGradient(x, y, 5, x, y, radius);
    tint.addColorStop(0, color);
    tint.addColorStop(0.4, rgba(color, 0.46));
    tint.addColorStop(1, rgba(color, 0));
    ctx.fillStyle = tint;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }
}

function drawMakeupSparkles(ctx, point, sparkle) {
  // Translucent white catches the light without hiding the pigment underneath.
  const color = sparkle.id === 'clear' ? 'rgba(255, 255, 255, 0.56)' : sparkle.hex;
  const offset = Math.sin(point.x * 1.31 + point.y * 2.17) * 17;
  const radius = 5 + Math.abs(offset) * 0.29;
  ctx.fillStyle = color;
  ctx.beginPath();
  for (const [x, y, size] of [
    [point.x, point.y, radius * 0.7],
    [point.x + offset, point.y - 14, radius],
    [point.x - offset, point.y + 15, radius * 0.65]
  ]) {
    ctx.moveTo(x, y - size);
    ctx.quadraticCurveTo(x + 1, y - 1, x + size, y);
    ctx.quadraticCurveTo(x + 1, y + 1, x, y + size);
    ctx.quadraticCurveTo(x - 1, y + 1, x - size, y);
    ctx.quadraticCurveTo(x - 1, y - 1, x, y - size);
    ctx.closePath();
  }
  ctx.fill();
}

function setupMakeup() {
  const studio = document.getElementById('makeupStudio');
  const face = studio.querySelector('.makeup-face');
  const masks = createMakeupMasks();
  const regions = [...face.querySelectorAll('.makeup-target')].map((target) => ({
    target,
    mirrored: target.matches('.makeup-eye.right'),
    layers: new Map([...target.querySelectorAll('.makeup-layer')].map((node) => {
      const product = node.dataset.product;
      return [product, createMakeupLayer(node, masks[product])];
    }))
  }));
  face.querySelectorAll('.makeup-eye-white').forEach((canvas) => drawMakeupEye(canvas, masks.eye));

  const status = document.getElementById('makeupStatus');
  const makeup = { tool: MAKEUP_TOOLS[0], color: MAKEUP_COLORS[0], sparkle: null };
  let stroke = null;
  const groups = [
    { container: 'makeupToolOptions', options: MAKEUP_TOOLS, key: 'tool' },
    { container: 'makeupColorOptions', options: MAKEUP_COLORS, key: 'color', swatch: 'hex' },
    { container: 'makeupSparkleOptions', options: MAKEUP_SPARKLES, key: 'sparkle', swatch: 'hex' }
  ];

  function updateSelection() {
    groups.forEach(({ container, options, key }) => {
      const buttons = document.getElementById(container).children;
      options.forEach((option, index) => {
        const selected = makeup[key] === option && (key !== 'color' || !makeup.sparkle);
        buttons[index].classList.toggle('selected', selected);
        buttons[index].setAttribute('aria-pressed', selected);
      });
    });

    regions.forEach(({ target }) => {
      target.disabled = target.dataset.area !== makeup.tool.area;
    });

    const { tool, color, sparkle } = makeup;
    if (!sparkle) {
      status.textContent = `Brush ${color.name} ${tool.name.toLowerCase()} onto ${tool.target}.`;
    } else if (sparkle.id === 'none') {
      status.textContent = `Brush over ${tool.target} to erase sparkles from ${tool.name.toLowerCase()}.`;
    } else {
      status.textContent = `Brush ${sparkle.name.toLowerCase()} onto ${tool.name.toLowerCase()}.`;
    }
  }

  function paintLayer(layer, from, to, { tool, color, sparkle }) {
    if (!sparkle) {
      const brush = tool.id === 'blush' ? brushBlush : drawMakeupStroke;
      layer.pigment.save();
      layer.pigment.clip(layer.mask.path, layer.mask.rule);
      brush(layer.pigment, from, to, color.hex);
      layer.pigment.restore();
    } else if (sparkle.id === 'none') {
      layer.glitter.save();
      layer.glitter.globalCompositeOperation = 'destination-out';
      drawMakeupStroke(layer.glitter, from, to, '#000', SPARKLE_ERASER_WIDTH);
      layer.glitter.restore();
    } else {
      layer.glitter.save();
      layer.glitter.clip(layer.mask.path, layer.mask.rule);
      drawMakeupSparkles(layer.glitter, to, sparkle);
      layer.glitter.restore();
    }
  }

  function paintOnFace(from, to, selection) {
    regions.forEach(({ target, mirrored, layers }) => {
      const layer = layers.get(selection.tool.id);
      if (!layer) return;
      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const localPoint = ({ x, y }) => ({
        x: ((mirrored ? rect.right - x : x - rect.left) / rect.width) * MAKEUP_WIDTH,
        y: ((y - rect.top) / rect.height) * MAKEUP_HEIGHT
      });
      paintLayer(layer, localPoint(from), localPoint(to), selection);
    });
  }

  function moveBrush(event) {
    if (stroke?.pointerId !== event.pointerId) return;
    const from = stroke.previous;
    const to = { x: event.clientX, y: event.clientY };
    const length = Math.hypot(to.x - from.x, to.y - from.y);
    if (!length) return;
    if (!stroke.sparkle || stroke.sparkle.id === 'none') {
      paintOnFace(from, to, stroke);
    } else {
      // Carry spacing between pointer events so fast and slow drags leave the same trail.
      let distance = stroke.nextSparkle;
      for (; distance <= length; distance += SPARKLE_SPACING) {
        const progress = distance / length;
        const point = { x: from.x + (to.x - from.x) * progress, y: from.y + (to.y - from.y) * progress };
        paintOnFace(point, point, stroke);
      }
      stroke.nextSparkle = distance - length;
    }
    stroke.previous = to;
  }

  groups.forEach(({ container, options, key, swatch }) => {
    renderOptions(container, options, '', (id) => {
      makeup[key] = options.find((option) => option.id === id);
      if (key === 'color') makeup.sparkle = null;
      updateSelection();
    }, swatch);
  });

  face.addEventListener('pointerdown', (event) => {
    const target = event.target.closest('.makeup-target');
    if (stroke || event.button !== 0 || !target || target.disabled) return;
    event.preventDefault();
    face.setPointerCapture(event.pointerId);
    const point = { x: event.clientX, y: event.clientY };
    stroke = { ...makeup, pointerId: event.pointerId, previous: point, nextSparkle: SPARKLE_SPACING };
    paintOnFace(point, point, stroke);
  });
  face.addEventListener('pointermove', moveBrush);
  face.addEventListener('pointerup', (event) => {
    moveBrush(event);
    if (stroke?.pointerId === event.pointerId) stroke = null;
  });
  for (const eventName of ['pointercancel', 'lostpointercapture']) {
    face.addEventListener(eventName, (event) => {
      if (stroke?.pointerId === event.pointerId) stroke = null;
    });
  }

  for (const { target, layers } of regions) {
    target.addEventListener('click', (event) => {
      if (event.detail !== 0 || !target.matches(':focus-visible') || target.disabled) return;
      const [x, y] = makeup.tool.brushPoint;
      paintLayer(layers.get(makeup.tool.id), { x, y }, { x, y }, makeup);
    });
  }

  document.getElementById('resetMakeupButton').addEventListener('click', () => {
    regions.forEach(({ layers }) => layers.forEach(({ reset }) => reset()));
    stroke = null;
    makeup.sparkle = null;
    updateSelection();
  });

  updateSelection();
}
