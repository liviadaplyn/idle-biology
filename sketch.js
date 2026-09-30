/*
Created by: Liv Daplyn
Last updated: 23/09/2026
This code defines the main sketch
This is were the code starts from and each class and data in brought into
and interacts from. 
*/

// Global variables
let plant = new Plant("My Plant"); // Create a new Plant object with the name "My Plant"
let activeEvent = null; // only one event at a time
let currentScreen = "Home"; // Default screen is Home
let backgroundColour = [100, 200, 240]; // Default background color
let buttonsConstant = [
  new Button(15, 95, 45, 45, 10, "Home"), // Home button
  new Button(15, 155, 45, 45, 10, "Shoots"), // Shoots button
  new Button(15, 215, 45, 45, 10, "Roots"), // Roots button
  new Button(15, 275, 45, 45, 10, "Journal"), // Journal button
  new Button(15, 335, 45, 45, 10, "Settings"), // Settings button
  new Button(60, 95, 45, 45, 10, "Stats"), // Stats button
  new Button(125, 95, 45, 45, 10, "Reset") // Reset button
];

function preload() {}

function setup() {
  // Set up the canvas and initial game state
  createCanvas(windowWidth, windowHeight);
  strokeCap(SQUARE);
  frameRate(60);
  angleMode(DEGREES);
  loadGame(); // Load the game state from local storage if it exists
}

function windowResized() {
  //resizes the canvas to be the size of the screen
  resizeCanvas(window.innerWidth, window.innerHeight);
  // Update button positions based on new window size
  buttonsConstant[5].windowResized(windowWidth - 60, 95); // Stats button
  buttonsConstant[6].windowResized(windowWidth - 125, 95); // Reset button
}

function draw() {
  saveGame(); // Save the game state to local storage on each frame
  
  // Main game loop
  background(backgroundColour[0], backgroundColour[1], backgroundColour[2]);

  // Update button positions on the right based on current window size
  buttonsConstant[5].windowResized(windowWidth - 60, 95); // Stats button
  buttonsConstant[6].windowResized(windowWidth - 125, 95); // Reset button
  // Draw the screen overlay (constant UI elements and buttons)
  screenOverlay();

  // Update plant state
  plant.update();

  // Update due to screen size, prevent overflow and keep oragnised
  // VALIDATION to ensure the plant's growth does not exceed the canvas size
  validateCanvasSize(); 

  
  rect(75, 95, plant.growth, plant.growth, 10); //plant growing as level increases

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
  if (buttonsConstant[0].isPressed(mouseX, mouseY)) { // Home button
    currentScreen = "Home";
    backgroundColour = [100, 200, 240]; // Change background color for Home screen
    return;
  }
  if (buttonsConstant[1].isPressed(mouseX, mouseY)) { // Shoots button
    currentScreen = "Shoots";
    backgroundColour = [120, 240, 200]; // Change background color for Shoots screen
    return;
  }
  if (buttonsConstant[2].isPressed(mouseX, mouseY)) { // Roots button
    currentScreen = "Roots";
    backgroundColour = [50, 50, 50]; // Change background color for Roots screen
    return;
  }
  if (buttonsConstant[3].isPressed(mouseX, mouseY)) { // Journal button
    currentScreen = "Journal";
    backgroundColour = [200, 200, 240]; // Change background color for Journal screen
    return;
  }
  if (buttonsConstant[4].isPressed(mouseX, mouseY)) { // Settings button
    currentScreen = "Settings";
    backgroundColour = [180, 187, 191]; // Change background color for Settings screen
    return;
  }
  if (buttonsConstant[5].isPressed(mouseX, mouseY)) { // Stats button
    currentScreen = "Stats";
    backgroundColour = [180, 180, 180]; // Change background color for Stats screen
    return;
  }
  if (buttonsConstant[6].isPressed(mouseX, mouseY)) { // Reset button
    resetGame(); // Call the resetGame function to reset the game state
    return;
  }
}

function validateCanvasSize() {
  // VALIDATION to ensure the plant's growth does not exceed the canvas size
  if (plant.growth >= width - 160 || plant.growth >= height - 160 ) {
    // Validation to stop the plant visual from expanding beyond the screen
    let smallestDimension = Math.min(width, height);
    plant.growth = smallestDimension - 25; // Set growth to the smallest dimension minus a margin
  }
}

function drawUpgrades() {
  // Draw the upgrade buttons on the screen
  for (let i = 0; i < UPGRADE_POOL.length; i++) {
    if (currentScreen == UPGRADE_POOL[i].screen) {
      if (UPGRADE_POOL[i].isUnlocked(plant)) {
        UPGRADE_POOL[i].enable();
        UPGRADE_POOL[i].draw();
      }
    }
  }
}

function screenOverlay() {
  // Draw UI elements
  noStroke();
  fill(90, 160, 110);
  rect(0, 0, width, 80); //top bar
  fill(200, 200, 200, 150);
  rect(20, 20, width / 4, 40, 10); //profile

  // Draw buttons
  for (let i = 0; i < buttonsConstant.length; i++) {
    // Iterates through the buttons array and enables and draws each button on the screen
    buttonsConstant[i].enable();
    buttonsConstant[i].draw();
  }

  fill(200, 200, 200, 150);
  rect(width / 4 + 40, 20, width / 4, 25, 30); //glucose
  rect((width / 4 + 30) * 2, 20, width / 4, 25, 30); //water
  fill(0);
  textAlign(LEFT, CENTER);
  textSize(12);
  text("Level: " + plant.level + " . " + plant.xp + "\nHealth: " + plant.health, 30, 40);
  text("Glucose: " + int(plant.glucose), width / 4 + 50, 20 + 25/2);
  text("Water: " + int(plant.water), (width / 4 + 40) * 2, 20 + 25/2);
}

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

function saveGame() {
  // Save the current game state to local storage
  const gameSave = {
    plant: {
      name: plant.name,
      level: plant.level,
      xp: plant.xp,
      glucose: plant.glucose,
      water: plant.water,
      minerals: plant.minerals,
      glucoseRate: plant.glucoseRate,
      waterRate: plant.waterRate,
      mineralRate: plant.mineralRate,
      transpirationRate: plant.transpirationRate,
      light: plant.light,
      co2: plant.co2,
      health: plant.health,
      growth: plant.growth,
      season: plant.season,
      dayCount: plant.dayCount,
      lastSaved: new Date() // Update the last saved time to the current time
    },
    upgrades: UPGRADE_POOL.map( upgrade => ({
      level: upgrade.currentLevel,
      waterCost: upgrade.waterCost,
      glucoseCost: upgrade.glucoseCost,
      isUnlocked: upgrade.unLocked
    }))
  };
  localStorage.setItem("gameSave", JSON.stringify(gameSave));
}

function loadGame() {
  // Load the game state from local storage, if it exists
  const savedState = localStorage.getItem("gameSave");
  if (savedState) {
    const gameSave = JSON.parse(savedState);
    calculateOfflineProgress(gameSave); // Calculate offline progress before loading the saved state
    plant.name = gameSave.plant.name;
    plant.level = gameSave.plant.level;
    plant.xp = gameSave.plant.xp;
    plant.glucose = gameSave.plant.glucose;
    plant.water = gameSave.plant.water;
    plant.minerals = gameSave.plant.minerals;
    plant.glucoseRate = gameSave.plant.glucoseRate;
    plant.waterRate = gameSave.plant.waterRate;
    plant.mineralRate = gameSave.plant.mineralRate;
    plant.transpirationRate = gameSave.plant.transpirationRate;
    plant.light = gameSave.plant.light;
    plant.co2 = gameSave.plant.co2;
    plant.health = gameSave.plant.health;
    plant.growth = gameSave.plant.growth;
    plant.season = gameSave.plant.season;
    plant.dayCount = gameSave.plant.dayCount;
    plant.lastSaved = gameSave.plant.lastSaved;
    for (let i = 0; i < UPGRADE_POOL.length; i++) {
      UPGRADE_POOL[i].currentLevel = gameSave.upgrades[i].level;
      UPGRADE_POOL[i].waterCost = gameSave.upgrades[i].waterCost;
      UPGRADE_POOL[i].glucoseCost = gameSave.upgrades[i].glucoseCost;
      UPGRADE_POOL[i].unLocked = gameSave.upgrades[i].isUnlocked;
    }
  }
}

function resetGame() {
  // Reset the game state to its initial values
  plant = new Plant("My Plant"); // Reset the plant to a new instance
  for (let i = 0; i < UPGRADE_POOL.length; i++) {
    UPGRADE_POOL[i].currentLevel = 0; // Reset each upgrade's level
    UPGRADE_POOL[i].unLocked = false; // Lock all upgrades
  }
  localStorage.removeItem("gameSave"); // Remove the saved game state from local storage
}

function calculateOfflineProgress(gameSave) {
  // Calculate the time elapsed since the last save and apply offline progress to the plant
  const now = new Date();
  const lastSaved = new Date(gameSave.plant.lastSaved);
  const elapsedTime = (now - lastSaved) / 1000; // Time in seconds
  
  // Calculate offline gains based on the plant's rates and elapsed time
  const offlineGlucoseGain = gameSave.plant.glucoseRate * elapsedTime;
  const offlineWaterGain = gameSave.plant.waterRate * elapsedTime;
  const offlineMineralGain = gameSave.plant.mineralRate * elapsedTime;

  // Update the plant's resources based on offline gains
  gameSave.plant.glucose += offlineGlucoseGain;
  gameSave.plant.water += offlineWaterGain;
  gameSave.plant.minerals += offlineMineralGain;
  
  // Update the last saved time to now
  gameSave.plant.lastSaved = now;
}