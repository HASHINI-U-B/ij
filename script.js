const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const game = {
  width: canvas.width,
  height: canvas.height,
  lastTime: 0,
  isRunning: false,
};

function init() {
  game.isRunning = true;
  game.lastTime = performance.now();
  requestAnimationFrame(gameLoop);
}

function update(deltaTime) {
  // Game state updates will go here
}

function draw() {
  // Clear canvas
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, 0, game.width, game.height);

  // Placeholder environment text
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "600 24px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Game Environment Initialized", game.width / 2, game.height / 2);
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
