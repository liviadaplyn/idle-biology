let water = 100;
let light = 1;
let co2Lvs = 1;
let photosynthesisRate = 1;
let oxygenLvs;
let glucose = 100;
let minerals = 10;
let growth = 5;
let health = 0;
let waterUptakeRate = 1;
let activeEvent = null; // only one event at a time

// weight: higher = more common. drought(30) is 3x more likely than frost(10)
const EVENT_POOL = [
  {
    id: "drought",
    label: "🌵 Drought",
    description: "Soil moisture critically low. Water uptake halved.",
    weight: 30,
    duration: 20000, // ms
    onStart: () => {
      waterUptakeRate *= 0.5;
    },
    onEnd: () => {
      waterUptakeRate *= 2; // restore
    },
  },
  {
    id: "storm",
    label: "⛈ Storm",
    description:
      "Heavy rain — water abundant, but low light hits photosynthesis.",
    weight: 25,
    duration: 15000,
    onStart: () => {
      waterUptakeRate *= 2;
      photosynthesisRate *= 0.4;
    },
    onEnd: () => {
      waterUptakeRate *= 0.5;
      photosynthesisRate /= 0.4;
    },
  },
  {
    id: "frost",
    label: "❄️ Frost",
    description: "Freezing temperatures. All processes slowed significantly.",
    weight: 15,
    duration: 25000,
    onStart: () => {
      photosynthesisRate *= 0.2;
      waterUptakeRate *= 0.3;
    },
    onEnd: () => {
      photosynthesisRate /= 0.2;
      waterUptakeRate /= 0.3;
    },
  },
  {
    id: "perfect",
    label: "☀️ Ideal Conditions",
    description: "Warm sun, moist soil. All production rates boosted.",
    weight: 20,
    duration: 12000,
    onStart: () => {
      photosynthesisRate *= 1.5;
      waterUptakeRate *= 1.3;
    },
    onEnd: () => {
      photosynthesisRate /= 1.5;
      waterUptakeRate /= 1.3;
    },
  },
  {
    id: "herbivore",
    label: "🐛 Herbivore Attack",
    description: "Insects are eating your leaves. Photosynthesis reduced.",
    weight: 10,
    duration: 18000,
    onStart: () => {
      photosynthesisRate *= 0.6;
    },
    onEnd: () => {
      photosynthesisRate /= 0.6;
    },
  },
  {
    id: "fungi",
    label: "🍄 Fungal Bloom",
    description: "Fungus network thriving. Mineral absorption surges.",
    weight: 10,
    duration: 10000,
    onStart: () => {
      minerals += 200;
      water += 200;
      glucose += 200;
    },
    onEnd: () => {}, // one-time bonus, nothing to undo
  },
];

function preload() {}

function setup() {
  createCanvas(windowWidth, windowHeight);
  strokeCap(SQUARE);
  frameRate(60);
  angleMode(DEGREES);
}

function windowResized() {
  //resizes the canvas to be the size of the screen
  resizeCanvas(windowWidth, windowHeight);
}

let improveButton = new Button(
  100,
  100,
  100,
  60,
  10,
  " Improve \n G: 50 \n W: 50 "
);

function draw() {
  background(190, 240, 200);

  update();

  fill(90, 160, 110);
  rect(20, 20, width / 4, 40, 10); //profile

  rect(20, 80, 40, 40, 10); //pause / setteings / home
  rect(20, 140, 40, 40, 10); //shoots
  rect(20, 200, 40, 40, 10); //roots

  fill(90, 160, 110, 150);
  rect(width / 4 + 40, 20, width / 4, 25, 30); //glucose
  rect((width / 4 + 30) * 2, 20, width / 4, 25, 30); //water
  fill(0);
  textAlign(LEFT, CENTER);
  text("Health Level: " + health, 30, 35);
  text("Glucose: " + int(glucose), width / 4 + 50, 35);
  text("Water: " + int(water), (width / 4 + 40) * 2, 35);

  improveButton.enable();
  improveButton.draw();

  rect(100, 200, growth, growth, 10); //plant growing eg
}

function update() {
  let limitingFactor = min(light, water, co2Lvs);
  water += (deltaTime / 1000) * waterUptakeRate;
  glucose += (deltaTime / 1000) * photosynthesisRate;
}

function mouseClicked() {
  if (improveButton.isPressed(mouseX, mouseY)) {
    health += 5;
    growth += 5;
    glucose -= 50;
    water -= 50;
    triggerEvent();
    return;
  }
}

//weighted probability event
function weightedRandom(pool) {
  let totalWeight = 0;
  for (let event of pool) {
    totalWeight += event.weight;
  }
  let roll = Math.random() * totalWeight;

  for (let event of pool) {
    roll -= event.weight;
    if (roll <= 0) return event;
  }

  return pool[pool.length - 1]; // fallback
}

function triggerEvent() {
  if (health % 10 !== 0) return false;
  if (activeEvent) return false; // don't stack events

  const chosen = weightedRandom(EVENT_POOL);
  activeEvent = chosen;

  chosen.onStart();
  logEvent(chosen);

  // auto-resolve after duration
  setTimeout(() => {
    chosen.onEnd();
    activeEvent = null;
    console.log(`Event ended: ${chosen.label}`);
  }, chosen.duration);

  return chosen;
}

function logEvent(event) {
  console.log(`[EVENT] ${event.label} — ${event.description}`);
}
