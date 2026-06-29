// Global variables
let plant = new Plant("My Plant");
let activeEvent = null; // only one event at a time

let improveButton = new Button(
  100,
  100,
  100,
  60,
  10,
  " Improve \n G: 50 \n W: 50 "
);

// weight: higher = more common. drought(30) is 3x more likely than frost(10)
const EVENT_POOL = [
  {
    id: "drought",
    label: "🌵 Drought",
    description: "Soil moisture critically low. Water uptake halved.",
    weight: 30,
    duration: 20000, // ms
    onStart: () => {
      plant.waterRate *= 0.5;
    },
    onEnd: () => {
      plant.waterRate *= 2; // restore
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
      plant.waterRate *= 2;
      plant.glucoseRate *= 0.4;
    },
    onEnd: () => {
      plant.waterRate *= 0.5;
      plant.glucoseRate /= 0.4;
    },
  },
  {
    id: "frost",
    label: "❄️ Frost",
    description: "Freezing temperatures. All processes slowed significantly.",
    weight: 15,
    duration: 25000,
    onStart: () => {
      plant.glucoseRate *= 0.2;
      plant.waterRate *= 0.3;
    },
    onEnd: () => {
      plant.glucoseRate /= 0.2;
      plant.waterRate /= 0.3;
    },
  },
  {
    id: "perfect",
    label: "☀️ Ideal Conditions",
    description: "Warm sun, moist soil. All production rates boosted.",
    weight: 20,
    duration: 12000,
    onStart: () => {
      plant.glucoseRate *= 1.5;
      plant.waterRate *= 1.3;
    },
    onEnd: () => {
      plant.glucoseRate /= 1.5;
      plant.waterRate /= 1.3;
    },
  },
  {
    id: "herbivore",
    label: "🐛 Herbivore Attack",
    description: "Insects are eating your leaves. Photosynthesis reduced.",
    weight: 10,
    duration: 18000,
    onStart: () => {
      plant.glucoseRate *= 0.6;
    },
    onEnd: () => {
      plant.glucoseRate /= 0.6;
    },
  },
  {
    id: "fungi",
    label: "🍄 Fungal Bloom",
    description: "Fungus network thriving. Mineral absorption surges.",
    weight: 10,
    duration: 10000,
    onStart: () => {
      plant.minerals += 200;
      plant.water += 200;
      plant.glucose += 200;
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

function draw() {
  // Main game loop
  background(190, 240, 200);

  // Update plant state
  plant.update();

  // Draw UI elements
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
  text("Health Level: " + plant.health, 30, 35);
  text("Glucose: " + int(plant.glucose), width / 4 + 50, 35);
  text("Water: " + int(plant.water), (width / 4 + 40) * 2, 35);

  improveButton.enable();
  improveButton.draw();

  rect(100, 200, plant.growth, plant.growth, 10); //plant growing as level increases
}

function mouseClicked() {
  // Check if the improve button was clicked
  if (improveButton.isPressed(mouseX, mouseY)) {
    plant.growth += 5;
    plant.glucose -= 50;
    plant.water -= 50;
    triggerEvent();
    return;
  }
}

//weighted probability event
function weightedRandom(pool) {
  // Calculate total weight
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
  // Trigger a random event from the pool, if no event is currently active
  if (activeEvent) return false;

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
  // Show event details in the console
  console.log(`[EVENT] ${event.label} — ${event.description}`);
}
