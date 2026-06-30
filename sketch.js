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
  textSize(12);
  text("Health Level:" + plant.health, 30, 40);
  text("Glucose: " + int(plant.glucose), width / 4 + 50, 20 + 25/2);
  text("Water: " + int(plant.water), (width / 4 + 40) * 2, 20 + 25/2);

  improveButton.enable();
  improveButton.draw();

  rect(100, 200, plant.growth, plant.growth, 10); //plant growing as level increases

  if (activeEvent) {
    activeEvent.drawEvent();
  }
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
    // Cycles through the event pool and adds up the weights of all events to get a total weight
    totalWeight += event.weight;
  }
  // Generate a random number between 0 and total weight
  let roll = Math.random() * totalWeight;

  for (let event of pool) {
    // Iterate through the pool and subtract each event's weight from the roll
    // When the roll is less than or equal to zero, that event is selected
    roll -= event.weight;
    if (roll <= 0) return event;
  }
  // If no event is selected (which shouldn't happen), return the last event in the pool as a fallback
  return pool[pool.length - 1];
}

function triggerEvent() {
  // Trigger a random event from the pool, if no event is currently active
  if (activeEvent) return false;

  // Select a random event based on weighted probabilities
  const chosen = weightedRandom(EVENT_POOL);
  activeEvent = chosen;

  // Start the event and apply its effects
  chosen.startEvent(plant);

  // auto-resolve after duration
  setTimeout(() => {
    chosen.isExpired(); // Check if the event has expired and end it if necessary
    activeEvent = null;
  }, chosen.duration);

  return chosen;
}