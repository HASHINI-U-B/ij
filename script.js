const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const game = {
  width: canvas.width,
  height: canvas.height,
  lastTime: 0,
  isRunning: false,
  dustMotes: [],
};

function init() {
  // Initialize floating dust motes for sunlit atmosphere
  game.dustMotes = Array.from({ length: 28 }, () => ({
    x: Math.random() * game.width,
    y: Math.random() * (game.height - 100),
    r: 1 + Math.random() * 2,
    speedY: -4 - Math.random() * 8,
    speedX: (Math.random() - 0.5) * 6,
    alpha: 0.2 + Math.random() * 0.45,
  }));

  game.isRunning = true;
  game.lastTime = performance.now();
  requestAnimationFrame(gameLoop);
}

function update(deltaTime) {
  for (const mote of game.dustMotes) {
    mote.x += mote.speedX * deltaTime;
    mote.y += mote.speedY * deltaTime;

    if (mote.y < 20) {
      mote.y = game.height - 90;
      mote.x = Math.random() * game.width;
    }
    if (mote.x < 0) mote.x = game.width;
    if (mote.x > game.width) mote.x = 0;
  }
}

function draw() {
  ctx.clearRect(0, 0, game.width, game.height);

  drawLoftStructure();
  drawWindows();
  drawHangingTapestries();
  drawYarnShelf();
  drawMainLoom();
  drawSideLoom();
  drawSunlightBeams();
  drawDustMotes();
}

function drawLoftStructure() {
  // Warm plaster back wall
  const wallGrad = ctx.createLinearGradient(0, 0, 0, 440);
  wallGrad.addColorStop(0, "#3b2c22");
  wallGrad.addColorStop(0.5, "#594131");
  wallGrad.addColorStop(1, "#4a3527");
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, game.width, 440);

  // Wooden floor
  const floorGrad = ctx.createLinearGradient(0, 440, 0, game.height);
  floorGrad.addColorStop(0, "#6e472b");
  floorGrad.addColorStop(1, "#422816");
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, 440, game.width, game.height - 440);

  // Floorboard lines
  ctx.strokeStyle = "#361f10";
  ctx.lineWidth = 1.5;
  for (let y = 460; y < game.height; y += 26) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(game.width, y);
    ctx.stroke();
  }
  for (let x = 40; x < game.width; x += 110) {
    ctx.beginPath();
    ctx.moveTo(x, 440);
    ctx.lineTo(x - 45, game.height);
    ctx.stroke();
  }

  // Baseboard
  ctx.fillStyle = "#3b2314";
  ctx.fillRect(0, 430, game.width, 12);

  // Exposed wooden ceiling rafters & beams
  ctx.fillStyle = "#2f1b0f";
  ctx.fillRect(0, 0, game.width, 28);

  // Diagonal roof rafters
  ctx.strokeStyle = "#3b2314";
  ctx.lineWidth = 14;
  for (let x = 60; x < game.width; x += 170) {
    ctx.beginPath();
    ctx.moveTo(x, 28);
    ctx.lineTo(x + 30, 80);
    ctx.stroke();
  }

  // Vertical wooden support posts
  const postPositions = [28, 370, 748];
  for (const px of postPositions) {
    ctx.fillStyle = "#3d2415";
    ctx.fillRect(px, 28, 24, 412);
    ctx.fillStyle = "#52321e";
    ctx.fillRect(px + 4, 28, 6, 412);
  }
}

function drawWindows() {
  const windows = [
    { x: 95, y: 65, w: 115, h: 175 },
    { x: 235, y: 65, w: 115, h: 175 },
  ];

  for (const win of windows) {
    // Sky glow
    const skyGrad = ctx.createLinearGradient(win.x, win.y, win.x, win.y + win.h);
    skyGrad.addColorStop(0, "#ffe8a3");
    skyGrad.addColorStop(0.6, "#ffd275");
    skyGrad.addColorStop(1, "#f7b267");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(win.x, win.y, win.w, win.h);

    // Window frame & panes
    ctx.strokeStyle = "#2b190e";
    ctx.lineWidth = 6;
    ctx.strokeRect(win.x, win.y, win.w, win.h);

    ctx.lineWidth = 3;
    ctx.beginPath();
    // Vertical mullion
    ctx.moveTo(win.x + win.w / 2, win.y);
    ctx.lineTo(win.x + win.w / 2, win.y + win.h);
    // Horizontal mullions
    ctx.moveTo(win.x, win.y + win.h * 0.33);
    ctx.lineTo(win.x + win.w, win.y + win.h * 0.33);
    ctx.moveTo(win.x, win.y + win.h * 0.66);
    ctx.lineTo(win.x + win.w, win.y + win.h * 0.66);
    ctx.stroke();

    // Window sill
    ctx.fillStyle = "#4a2c18";
    ctx.fillRect(win.x - 6, win.y + win.h, win.w + 12, 10);
  }
}

function drawHangingTapestries() {
  // Tapestry 1: Geometric diamond motif (center-right wall)
  drawTapestry(425, 70, 95, 165, "#c85a32", "#f4d35e", "#2b4162", "diamonds");

  // Tapestry 2: Chevron & stripe motif (far-right wall)
  drawTapestry(550, 85, 85, 145, "#2b4162", "#e07a5f", "#f2cc8f", "chevrons");
}

function drawTapestry(x, y, w, h, bgColor, accent1, accent2, pattern) {
  // Wooden hanging rod
  ctx.fillStyle = "#2b190e";
  ctx.fillRect(x - 10, y - 6, w + 20, 6);

  // Tapestry body
  ctx.fillStyle = bgColor;
  ctx.fillRect(x, y, w, h);

  // Decorative border
  ctx.strokeStyle = accent2;
  ctx.lineWidth = 4;
  ctx.strokeRect(x + 6, y + 6, w - 12, h - 12);

  if (pattern === "diamonds") {
    ctx.fillStyle = accent1;
    for (let row = 0; row < 3; row++) {
      const cy = y + 36 + row * 44;
      const cx = x + w / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 16);
      ctx.lineTo(cx + 20, cy);
      ctx.lineTo(cx, cy + 16);
      ctx.lineTo(cx - 20, cy);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = accent2;
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = accent1;
    }
  } else if (pattern === "chevrons") {
    ctx.strokeStyle = accent1;
    ctx.lineWidth = 4;
    for (let row = 0; row < 4; row++) {
      const cy = y + 32 + row * 28;
      ctx.beginPath();
      ctx.moveTo(x + 14, cy + 10);
      ctx.lineTo(x + w / 2, cy - 8);
      ctx.lineTo(x + w - 14, cy + 10);
      ctx.stroke();
    }
  }

  // Fringe at bottom
  ctx.strokeStyle = "#f4e8c1";
  ctx.lineWidth = 2;
  for (let fx = x + 4; fx < x + w; fx += 6) {
    ctx.beginPath();
    ctx.moveTo(fx, y + h);
    ctx.lineTo(fx, y + h + 12);
    ctx.stroke();
  }
}

function drawYarnShelf() {
  const sx = 415;
  const sy = 285;
  const sw = 230;

  // Wooden shelf plank
  ctx.fillStyle = "#3d2415";
  ctx.fillRect(sx, sy, sw, 10);

  // Yarn spools
  const colors = ["#d95d39", "#f0a202", "#2b4162", "#588157", "#e07a5f", "#f4f1de"];
  colors.forEach((color, idx) => {
    const bx = sx + 14 + idx * 34;
    const by = sy - 28;
    ctx.fillStyle = color;
    ctx.fillRect(bx, by, 22, 28);
    // Spool caps
    ctx.fillStyle = "#2b190e";
    ctx.fillRect(bx - 2, by - 3, 26, 4);
    ctx.fillRect(bx - 2, by + 27, 26, 4);
  });
}

function drawMainLoom() {
  const lx = 115;
  const ly = 290;

  // Loom back frame
  ctx.fillStyle = "#5c3820";
  ctx.fillRect(lx, ly, 14, 175);
  ctx.fillRect(lx + 190, ly, 14, 175);
  // Top castle beam
  ctx.fillRect(lx - 8, ly, 220, 16);
  // Lower horizontal beams
  ctx.fillRect(lx, ly + 115, 204, 14);
  ctx.fillRect(lx, ly + 155, 204, 12);

  // Warp threads (vertical)
  ctx.strokeStyle = "rgba(244, 232, 193, 0.7)";
  ctx.lineWidth = 1.2;
  for (let wx = lx + 24; wx < lx + 184; wx += 6) {
    ctx.beginPath();
    ctx.moveTo(wx, ly + 16);
    ctx.lineTo(wx, ly + 115);
    ctx.stroke();
  }

  // Partially woven colorful tapestry on the loom
  const clothY = ly + 68;
  const clothH = 47;
  ctx.fillStyle = "#c85a32";
  ctx.fillRect(lx + 22, clothY, 160, clothH);

  // Woven stripes
  ctx.fillStyle = "#f4d35e";
  ctx.fillRect(lx + 22, clothY + 10, 160, 8);
  ctx.fillStyle = "#2b4162";
  ctx.fillRect(lx + 22, clothY + 26, 160, 10);

  // Wooden shuttle resting on the cloth
  ctx.fillStyle = "#8d5524";
  ctx.beginPath();
  ctx.ellipse(lx + 102, clothY + 4, 22, 5, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawSideLoom() {
  const sx = 665;
  const sy = 250;

  // Upright tapestry frame
  ctx.strokeStyle = "#4a2c18";
  ctx.lineWidth = 10;
  ctx.strokeRect(sx, sy, 85, 190);

  // Warp threads
  ctx.strokeStyle = "rgba(244, 232, 193, 0.6)";
  ctx.lineWidth = 1;
  for (let wx = sx + 12; wx < sx + 74; wx += 6) {
    ctx.beginPath();
    ctx.moveTo(wx, sy + 6);
    ctx.lineTo(wx, sy + 184);
    ctx.stroke();
  }

  // Woven section
  ctx.fillStyle = "#588157";
  ctx.fillRect(sx + 10, sy + 115, 65, 65);
  ctx.fillStyle = "#f2cc8f";
  ctx.fillRect(sx + 10, sy + 135, 65, 12);
}

function drawSunlightBeams() {
  ctx.save();
  const beamGrad = ctx.createLinearGradient(95, 65, 480, 560);
  beamGrad.addColorStop(0, "rgba(255, 232, 163, 0.28)");
  beamGrad.addColorStop(0.6, "rgba(255, 215, 130, 0.10)");
  beamGrad.addColorStop(1, "rgba(255, 215, 130, 0)");

  ctx.fillStyle = beamGrad;

  // Beam from left window
  ctx.beginPath();
  ctx.moveTo(95, 65);
  ctx.lineTo(210, 65);
  ctx.lineTo(430, 580);
  ctx.lineTo(210, 580);
  ctx.closePath();
  ctx.fill();

  // Beam from right window
  ctx.beginPath();
  ctx.moveTo(235, 65);
  ctx.lineTo(350, 65);
  ctx.lineTo(590, 580);
  ctx.lineTo(370, 580);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawDustMotes() {
  ctx.save();
  for (const mote of game.dustMotes) {
    ctx.fillStyle = `rgba(255, 240, 195, ${mote.alpha})`;
    ctx.beginPath();
    ctx.arc(mote.x, mote.y, mote.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function gameLoop(timestamp) {
  if (!game.isRunning) return;

  const deltaTime = (timestamp - game.lastTime) / 1000;
  game.lastTime = timestamp;

  update(deltaTime);
  draw();

  requestAnimationFrame(gameLoop);
}

window.addEventListener("DOMContentLoaded", init);
