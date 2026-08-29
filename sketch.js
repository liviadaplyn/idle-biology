/*
Created by: Liv Daplyn
Last updated: 03/07/2026
This code defines the main sketch
This is were the code starts from and each class and data in brought into
and interacts from. 
*/

// Global variables
let plant = new Plant("My Plant"); // Create a new Plant object with the name "My Plant"
let activeEvent = null; // only one event at a time

function preload() {}

function setup() {
  // Set up the canvas and initial game state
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

  // Update due to screen size, prevent overflow and keep oragnised
  // VALIDATION to ensure the plant's growth does not exceed the canvas size
  validateCanvasSize(); 

  // Draw UI elements
  fill(90, 160, 110);
  rect(20, 20, width / 4, 40, 10); //profile

  rect(20, 80, 40, 40, 10); //pause / settings / home
  rect(20, 140, 40, 40, 10); //shoots
  rect(20, 200, 40, 40, 10); //roots

  fill(90, 160, 110, 150);
  rect(width / 4 + 40, 20, width / 4, 25, 30); //glucose
  rect((width / 4 + 30) * 2, 20, width / 4, 25, 30); //water
  fill(0);
  textAlign(LEFT, CENTER);
  textSize(12);
  text("Level: " + plant.level + " . " + plant.xp + "\nHealth: " + plant.health, 30, 40);
  text("Glucose: " + int(plant.glucose), width / 4 + 50, 20 + 25/2);
  text("Water: " + int(plant.water), (width / 4 + 40) * 2, 20 + 25/2);

  rect(80, 80, plant.growth, plant.growth, 10); //plant growing as level increases

  drawUpgrades();

  if (activeEvent) {
    activeEvent.drawEvent();
  }
}

function mouseClicked() {
  // Check if a button was clicked and trigger the corresponding action
  for (let i = 0; i < UPGRADE_POOL.length; i++) {
    if (UPGRADE_POOL[i].isPressed(mouseX, mouseY)) {
      UPGRADE_POOL[i].purchase(plant);
      plant.growth += 5; 
      // Increase growth when an upgrade is purchased to show visual feedback of the upgrade
      return;
    }
  }
}

function validateCanvasSize() {
  // VALIDATION to ensure the plant's growth does not exceed the canvas size
  if (plant.growth >= width - 160 || plant.growth >= height - 160 ) {
    // Validation to stop the plant visual from expanding beyond the screen
    let smallestDimension = Math.min(width, height);
    plant.growth = smallestDimension;
  }
}

function drawUpgrades() {
  // Draw the upgrade buttons on the screen
  for (let i = 0; i < UPGRADE_POOL.length; i++) {
    UPGRADE_POOL[i].enable();
    UPGRADE_POOL[i].isUnlocked(plant);
    UPGRADE_POOL[i].draw();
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