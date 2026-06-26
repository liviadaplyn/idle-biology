let cells = 1;
let energy = 0;
let mutationLevel = 0;
let lastTime = 0;

function setup() {
  createCanvas(860, 520);
  frameRate(60);
  lastTime = millis();
}

function draw() {
  const now = millis();
  const delta = min(1.5, (now - lastTime) / 1000);
  lastTime = now;

  energy += delta * (0.8 + cells * 0.12);
  cells += delta * (0.008 + mutationLevel * 0.0015);
  mutationLevel = min(20, mutationLevel + delta * 0.01);

  background(8, 18, 32);
  drawBackground();
  drawEcosystem();
  drawHud();

  if (mouseIsPressed && mouseButton === LEFT) {
    energy += 0.9;
    mutationLevel += 0.02;
  }
}

function drawBackground() {
  noStroke();
  for (let i = 0; i < 120; i++) {
    fill(20 + i % 10, 80 + i % 20, 90 + i % 20, 80);
    circle(random(width), random(height), random(1, 3));
  }
}

function drawEcosystem() {
  push();
  translate(width / 2, height / 2);
  for (let i = 0; i < floor(cells); i++) {
    const angle = (i / max(1, cells)) * TWO_PI;
    const radius = 90 + (i % 5) * 18 + mutationLevel * 3;
    const x = cos(angle) * radius;
    const y = sin(angle) * radius;
    fill(90 + i % 20, 180 + mutationLevel * 4, 120 + i % 12);
    noStroke();
    circle(x, y, 12 + mutationLevel * 0.5);
  }

  if (cells > 1) {
    stroke(120, 220, 160, 120);
    strokeWeight(1.2);
    noFill();
    ellipse(0, 0, 220 + mutationLevel * 8, 140 + mutationLevel * 4);
  }
  pop();
}

function drawHud() {
  fill(255);
  noStroke();
  textSize(20);
  text(`Cells: ${cells.toFixed(1)}`, 30, 40);
  text(`Energy: ${energy.toFixed(1)}`, 30, 70);
  text(`Mutation: ${mutationLevel.toFixed(1)}`, 30, 100);

  textSize(14);
  text('Click to inject energy and accelerate evolution.', 30, 140);
}
