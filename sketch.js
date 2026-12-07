/*
Created by: Liv Daplyn
Last updated: 06/12/2026
This code defines the main sketch
This is were the code starts from and each class and data in brought into
and interacts from. 
*/

// Global variables
let plant = new Plant("My Plant"); // Create a new Plant object with the name "My Plant"
let activeEvent = null; // only one event at a time
let currentScreen = "Home"; // Default screen is Home

// Audio Global Variables
let bgm;
let clickSfx;
let levelUpSfx;
let settings;

let buttonsConstant = [
  new Button(15, 95, 45, 45, 10, "🏠"), // Home button
  new Button(15, 155, 45, 45, 10, "🌱"), // Shoots button
  new Button(15, 215, 45, 45, 10, "🥕"), // Roots button
  new Button(15, 275, 45, 45, 10, "📖"), // Journal button
  new Button(15, 335, 45, 45, 10, "⚙️"), // Settings button
  new Button(60, 95, 45, 45, 10, "📊"), // Stats button
  new Button(60, 155, 45, 45, 10, "🔄"), // Reset button
];


function preload() {
  bgm = loadSound("Audio/chill-fantasy.mp3");
  clickSfx = loadSound("Audio/typewriter-soft-click.wav");
  levelUpSfx = loadSound("Audio/happy-bells-notification.wav");
}

function setup() {
  // Set up the canvas and initial game state
  createCanvas(windowWidth, windowHeight);
  strokeCap(SQUARE);
  frameRate(60);
  angleMode(DEGREES);

  bgm.loop();
  bgm.setVolume(0.1);
  clickSfx.setVolume(0.5);
  levelUpSfx.setVolume(0.3);

  settings = new Settings(bgm, clickSfx, levelUpSfx);
  settings.buttons();
  settings.loadSettings(); // Load the settings from local storage if they exist

  loadGame(); // Load the game state from local storage if it exists

}


// ------ Window Resize and Input Handling -----
function windowResized() {
  //resizes the canvas to be the size of the screen
  resizeCanvas(window.innerWidth, window.innerHeight);
  // Update button positions based on new window size
  buttonsConstant[5].windowResized(windowWidth - 60, 95); // Stats button
  buttonsConstant[6].windowResized(windowWidth - 60, 155); // Reset button
  for (let i = 0; i < ENTRY_POOL.length; i++) {
    ENTRY_POOL[i].windowResized(window.innerWidth - 150); // Update journal entry widths based on new window size
  }
}
function mouseClicked() {
  // Check if a button was clicked and trigger the corresponding action
  for (let i = 0; i < UPGRADE_POOL.length; i++) {
    if (UPGRADE_POOL[i].isPressed(mouseX, mouseY)) {
      UPGRADE_POOL[i].purchase(plant);
      return;
    }
  }
  if (buttonsConstant[0].isPressed(mouseX, mouseY)) { // Home button
    currentScreen = "Home";
    // Change background color for Home screen
    return;
  }
  if (buttonsConstant[1].isPressed(mouseX, mouseY)) { // Shoots button
    currentScreen = "Shoots";
    // Change background color for Shoots screen
    return;
  }
  if (buttonsConstant[2].isPressed(mouseX, mouseY)) { // Roots button
    currentScreen = "Roots";
    // Change background color for Roots screen
    return;
  }
  if (buttonsConstant[3].isPressed(mouseX, mouseY)) { // Journal button
    currentScreen = "Journal";
    // Change background color for Journal screen
    return;
  }
  if (buttonsConstant[4].isPressed(mouseX, mouseY)) { // Settings button
    currentScreen = "Settings";
    // Change background color for Settings screen
    return;
  }
  if (buttonsConstant[5].isPressed(mouseX, mouseY)) { // Stats button
    currentScreen = "Stats";
    // Change background color for Stats screen
    return;
  }
  if (buttonsConstant[6].isPressed(mouseX, mouseY)) { // Reset button
    resetGame(); // Call the resetGame function to reset the game state
    return;
  }
  settings.mouseClicked(mouseX, mouseY);
}
function keyPressed() {
  settings.keyPressed(keyCode);
}


// ----- Drawing Functions -----
function draw() {
  saveGame(); // Save the game state to local storage on each frame
  
  // Main game loop
  background(settings.backgroundColours[currentScreen][0], settings.backgroundColours[currentScreen][1], settings.backgroundColours[currentScreen][2]);
  
  if (currentScreen == "Home") {
    drawHomePlantVisual(
      width / 2,
      height * 0.72,
      plant.level
    ); // Draw the plant visual on the Home screen
  }
  else if (currentScreen == "Shoots") {
    drawShootBackground(); // Draw the background for the Shoots screen
  }
  else if (currentScreen == "Roots") {
    drawRootBackground(); // Draw the background for the Roots screen
  }
  else if (currentScreen == "Settings") {
    settings.draw(); // Draw the settings screen
  }

  // Hide the settings screen if the current screen is not "Settings"
  if (currentScreen != "Settings") {
    settings.hideDraw(); // Hide the settings screen
  }

  // Update button positions on the right based on current window size
  buttonsConstant[5].windowResized(windowWidth - 60, 95); // Stats button
  buttonsConstant[6].windowResized(windowWidth - 60, 155); // Reset button
  // Draw the screen overlay (constant UI elements and buttons)
  screenOverlay();

  // Update plant state
  plant.update();

  drawUpgrades();
  drawJournalEntries();

  if (activeEvent) {
    activeEvent.drawEvent();
  }

  settings.updateVolumes(); // Update the audio volumes based on user input
  settings.tutorial.draw();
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
    if (currentScreen != UPGRADE_POOL[i].screen) {
      UPGRADE_POOL[i].disable();
    }
  }
}

function drawJournalEntries() {
  // Draw the journal entries on the screen
  for (let i = 0; i < ENTRY_POOL.length; i++) {
    if (currentScreen == "Journal") {
        ENTRY_POOL[i].draw();
    }
  }
}

function screenOverlay() {
  // Draw UI elements
  noStroke();
  fill(settings.uiColour);
  rect(0, 0, width, 80); //top bar
  let dimmedColour = settings.avatarColour;
  dimmedColour.setAlpha(100);
  fill(dimmedColour);
  rect(20, 20, width / 4, 40, 10); //profile
  dimmedColour.setAlpha(255); // Reset the alpha value for future use

  // Draw buttons
  for (let i = 0; i < buttonsConstant.length; i++) {
    // Iterates through the buttons array and enables and draws each button on the screen
    buttonsConstant[i].enable();
    buttonsConstant[i].draw();
  }

  fill(settings.glucoseColour);
  rect(width / 4 + 40, 20, width / 4, 25, 30); //glucose
  fill(settings.waterColour);
  rect((width / 4 + 30) * 2, 20, width / 4, 25, 30); //water
  fill(0);
  textAlign(LEFT, CENTER);
  textSize(12);
  text("Level: " + plant.level + " . " + plant.xp + "\nHealth: " + plant.health, 30, 40);
  text("Glucose: " + int(plant.glucose), width / 4 + 50, 20 + 25/2);
  text("Water: " + int(plant.water), (width / 4 + 40) * 2, 20 + 25/2);
}


// ----- Event Functions -----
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


// ----- Game Save and Load Functions -----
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

  settings.saveSettings(); // Save the settings to local storage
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

  // settings.loadSettings(); // Load the settings from local storage if they exist
}
function resetGame() {
  // Reset the game state to its initial values
  plant = new Plant("My Plant"); // Reset the plant to a new instance
  for (let i = 0; i < UPGRADE_POOL.length; i++) {
    UPGRADE_POOL[i].currentLevel = 0; // Reset each upgrade's level
    UPGRADE_POOL[i].unLocked = false; // Lock all upgrades
  }
  localStorage.removeItem("gameSave"); // Remove the saved game state from local storage

  settings.resetSettings(); // Reset settings to default values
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


// ----- Home Plant Visual -----
function drawHomePlantVisual(x, y, level) {
  //drawHomePlantVisual(width / 2, height * 0.72, plant.level);

  let target = calculateTargetGrowth();
  plant.growth = lerp(plant.growth, target, 0.04);
  // lerp is used to smoothly transition the visual growth of the plant towards 
  // the target growth based on its level, creating a more natural animation effect.

  push();
  translate(x, y);

  // Ground
  // Draw the ground as a rectangle covering the bottom half of the canvas
  noStroke();
  fill(settings.backgroundColours["Roots"][0], settings.backgroundColours["Roots"][1], settings.backgroundColours["Roots"][2]);
  rect(-width / 2, 0, width, height / 2); 

  // Roots
  drawRoots(level);

  // Stem
  stroke(66, 132, 58);
  strokeWeight(map(plant.growth, 0, 400, 4, 14));
  // map is used to adjust the stroke weight of the stem based on the plant's growth, making it thicker as the plant grows taller
  line(0, 0, 0, -plant.growth); // grows upward from the base point

  // Leaves
  // Draw leaves based on the plant's growth and level
  let leafCount = map(level, 1, 10, 2, 10); // More leaves as the plant levels up
  drawLeaves(plant.growth, leafCount);

  if (plant.glucose >= 500 || plant.water >= 500) {
    drawFlower(-plant.growth); 
    // Draw the flower at the top of the stem, adjusted for growth
  }

  pop();
}
function calculateTargetGrowth() {
  // Calculate the target growth of the plant based on its level and the canvas size
  let maxGrowth = min(width, height) - 160;
  let targetGrowth =  60 + plant.level * 6; // base size + growth per level
  return min(targetGrowth, maxGrowth);
}
function drawRoots(level) {

  push();

  stroke(settings.backgroundColours["Roots"][0] + 60, settings.backgroundColours["Roots"][1] + 30, settings.backgroundColours["Roots"][2] + 0);
  // 117, 91, 62
  // 50, 50, 50
  strokeWeight(map(plant.growth, 0, 400, 4, 14));
  strokeCap(ROUND);
  // map is used to adjust the stroke weight of the stem based on the plant's growth, making it thicker as the plant grows taller

  // Main root
  line(0, 0, 0, plant.growth); // grows upward from the base point

  // First root branches
  let margin = plant.growth / 2;
  if (level >= 2) {
    line(0, 30, -plant.growth, 30);
    line(0, 30, plant.growth, 30);
  }

  if (level >= 4) {
    line(-margin, 30, -margin, 95);
    line(margin, 30, margin, 95);
  }

  if (level >= 6) {
    line(-margin * 0.5, margin * 1.4, -margin - margin * 0.5, margin * 1.4);
    line(margin * 0.5, margin * 1.4, margin + margin * 0.5, margin * 1.4);
  }

  if (level >= 8) {
    line(-margin - margin * 0.5, margin * 1.4, -margin - margin * 0.5, plant.growth);
    line(-margin * 0.5, margin * 1.4, -margin * 0.5, plant.growth);

    line(margin + margin * 0.5, margin * 1.4, margin + margin * 0.5, plant.growth);
    line(margin * 0.5, margin * 1.4, margin * 0.5, plant.growth);
  }

  // Root hairs become more developed at higher levels
  if (level >= 3) {
    strokeWeight(2);
    for (let i = -2; i <= 2; i++) {
      let y = 60 - (i * margin * 0.4);
      line(-10, y, 10, y);
    }
  }
  if (level >= 5) {
    strokeWeight(2);
    for (let i = -4; i <= 4; i++) {
      let x = i * margin * 0.5;
      line(x, 30, x, margin);
    }
  }

  pop();
}
function drawLeaves(growth, leafCount) {
  // Draw leaves based on the plant's growth and level
  let leafColor = color(90, 180, 80);
  let leafSize = 15;
  //map(growth, 0, 300, 10, 45);
 
  for (let i = 0; i < leafCount; i++) {
    // spread leaves evenly up the stem, alternating sides
    let t = (i + 1) / (leafCount + 1);
    let side = i % 2 === 0 ? 1 : -1;
    let leafY = -growth * t * 0.6;
    let leafX = side * (leafSize * 0.3);
 
    push();

    // Translate to the leaf position and draw the leaf shape
    translate(leafX, leafY);
    randomSeed(50)
    rotate(side * random(20, 50)); // slight rotation for a natural look
    noStroke();
    fill(leafColor);
    beginShape();
    vertex(0, 0);
    // Right side of the leaf
    bezierVertex(0, 0, leafX + leafSize, leafY + leafSize, leafX, leafY - leafSize);
    // Left side of the leaf
    bezierVertex(leafX, leafY - leafSize, leafX - leafSize, leafY + leafSize, 0, 0);
    endShape(CLOSE);

    pop();
  }
}
function drawFlower(y) {

  push();
  translate(0, y - 10); // Position the flower at the top of the stem
  noStroke();

  // Petals
  fill(settings.avatarColour);
  petalCount = 9; // Number of petals

  for (let i = 0; i < petalCount; i++) {
    push();
    rotate(360 / petalCount * i);
    ellipse(0, -15, 10, 20);
    pop();
  }

  // Centre
  fill(settings.glucoseColour[0], settings.glucoseColour[1], settings.glucoseColour[2]);
  ellipse(0, 0, 12, 12);

  pop();
}


// ----- Shoots Visual -----
function drawShootBackground() {
  // Create a cellular tissue pattern
  drawLeafCells();

  // Add vascular tissue
  drawXylem();
  drawPhloem();
  fill(212, 237, 168, 50);
  rect(0, 0, width, height); 
  // Draw a rectangle to cover the entire canvas to soften the colors and create a more cohesive background effect
  drawShootParticles(); 
  // Draw particles representing water and glucose movement
}
  function drawLeafCells() {
  randomSeed(15); 
  // Set a fixed random seed for consistent cell placement - stops them from moving around every frame

  // Draw a grid of leaf cells
  for (let x = 0; x < width; x += 80) {
    for (let y = 0; y < height; y += 80) {

      let size = random(50, 80); // Random size for each cell

      // Draw the cell wall
      stroke(145, 187, 87);
      strokeWeight(3);
      fill(116, 164, 66);
      // Draw a rectangle with rounded corners to represent the cell wall
      rect(x, y, size, size, 10); 

      // Draw the cell interior
      noStroke();
      fill(174, 206, 96, 200);
      // Draw a rectangle with rounded corners to represent the cell interior
      rect(x + size * 0.1, y + size * 0.1, size * 0.8, size * 0.8, 8); 

      // Chloroplasts around the edge of each cell
      drawChloroplasts(x, y, size);
    }

  }
}
  function drawChloroplasts(x, y, size) {
  // Draw chloroplasts within a cell at position (x, y) with a given size
  noStroke();
  fill(97, 153, 56, 100);

  let number = floor(size / 12);

  for (let i = 0; i < number; i++) {
    // Random position for each chloroplast within the cell
    let cx = x + random(size * 0.2, size * 0.8);
    let cy = y + random(size * 0.2, size * 0.8);

    // Draw the chloroplast as an ellipse
    // Randomise the size of the chloroplasts for variation
    ellipse(cx, cy, random(5, 15), random(5, 15));
  }
}
  function drawXylem() {
  // Draw the xylem tissue on the right side of the screen
  push();
  // Position
  translate(width * 0.72, 200);

  // Outer vessel wall
  stroke(66, 132, 58);
  strokeWeight(9);
  rect(
    -25,
    -150,
    50,
    height - 10,
    20
  );

  // Hollow interior
  noStroke();
  fill(212, 237, 168);
  rect(
    -20,
    -145,
    40,
    height - 20,
    15
  );


  // Thickened angled xylem wall rings
  stroke(66, 132, 58, 150);
  strokeWeight(4);
  for (let y = -120; y < height - 10; y += 38) {
    line(
      -22,
      y,
      22,
      y + 3
    );
  }

  pop();
}
  function drawPhloem() {

  push();
  // Position
  translate(width * 0.30, 200);

  // Companion cells surrounding phloem
  stroke(66, 132, 58);
  strokeWeight(5);
  fill(195, 225, 115);

  for (let i = 0; i < height / 45; i++) {
    // Calculate the y position of each companion cell based on index (i)
    // Each companion cell is spaced 48 pixels apart vertically, starting from -145
    let y = -145 + i * 48;
    // Left companion cell
    rect(
      -64,
      y,
      38,
      48,
      10
    );
    // Right companion cell
    rect(
      26,
      y,
      38,
      48,
      10
    );
  }

  // Main phloem tube
  stroke(66, 132, 58);
  strokeWeight(7);
  fill(212, 237, 168);

  rect(
    -25,
    -145,
    50,
    height - 35,
    20
  );


  // Sieve plates
  for (let y = -105; y < height - 35; y += 50) {
    stroke(66, 132, 58, 150);
    strokeWeight(3);
    // Horizontal line to represent the sieve plate at the current y position
    line(
      -23,
      y,
      23,
      y
    );

    // Small pores
    noStroke();
    for (let x = -12; x <= 12; x += 8) {
      ellipse(
        x,
        y,
        4,
        4
      );
    }
  }

  pop();
}
  function drawShootParticles() {

  // Xylem water particles moving upwards
  push();
  // Position
  translate(width * 0.72, 200);
  // Water particles travelling upwards
  noStroke();

  for (let i = 0; i < height / 42; i++) {
    // Calculate the y position of each water particle based on frame count and index
    // height / 42 is used to determine the number of particles to draw based on the height of the screen, ensuring that there are enough particles to fill the phloem vessel
    // (height - 200) is used to offset the starting position of the particles so they start from the bottom of the xylem vessel
    // (frameCount * 1.5 + i * 40) is used to create a continuous upward movement of the particles, with each particle having a different starting position based on its index (i)
    // % height is used to wrap the particles around when they reach the top of the screen, so they reappear at the bottom and continue moving upwards
    let y = (height - 200) - ((frameCount * 1.5 + i * 40) % height);
    // Inner circle
    fill(settings.waterColour);
    ellipse(
      // The x position of the water particle is calculated using a sine function to create a wavy motion as the particles move upwards. The sine function takes the index (i) multiplied by 3 to create a wave pattern, and the result is multiplied by 8 to control the amplitude of the wave. This creates a visually appealing effect of water particles moving in a wavy path within the xylem vessel.
      sin(i * 3) * 10,
      y,
      10,
      10
    );
    // Outer circle
    // + 15 to make the outer circle slightly lighter than the inner circle, creating a subtle glow effect
    fill(settings.waterColour[0] + 15, settings.waterColour[1] + 15, settings.waterColour[2] + 15, 50);
    ellipse(
      sin(i * 3) * 10,
      y,
      20,
      20
    );
  }
  pop();


  // Phloem glucose particles moving downwards
  push();
  // Position
  translate(width * 0.30, 200);
  // Glucose particles moving through phloem
  noStroke();
  fill(221, 171, 67, 200);

  for (let i = 0; i < height / 46; i++) {
    // Calculate the y position of each water particle based on frame count and index
    // height / 46 is used to determine the number of particles to draw based on the height of the screen, ensuring that there are enough particles to fill the phloem vessel
    // - 200 is used to offset the starting position of the particles so they start from the top of the phloem vessel
    // (frameCount * 1.1 + i * 45) is used to create a continuous downward movement of the particles, with each particle having a different starting position based on its index (i)
    // % height is used to wrap the particles around when they reach the bottom of the screen, so they reappear at the top and continue moving downwards
    let y = -200 + ((frameCount * 1.1 + i * 45) % height);

    //Inner circle
    fill(settings.glucoseColour);
    ellipse(
      sin(i * 2) * 8,
      y,
      10,
      10
    );
    //Outer circle
    // + 15 to make the outer circle slightly lighter than the inner circle, creating a subtle glow effect
    fill(settings.glucoseColour[0] + 15, settings.glucoseColour[1] + 15, settings.glucoseColour[2] + 15, 50);
    ellipse(
      sin(i * 2) * 8,
      y,
      20,
      20
    );
  }

  
  // Glucose particles through root cell
  noStroke();
  // Glucose particles on the left side of the root
  for (let i = 0; i < height / 45; i++) {
    // Calculate the y position of each glucose particle based on index (i)
    // Each glucose particle is spaced 75 pixels apart vertically, starting from -145
    let x = (-120) + ((frameCount * 1 + i * 75) % 100);
    let y = -110 + i * 75;
    // Inner circle
    fill(settings.glucoseColour);
    ellipse(
      // The x position of the glucose particle is calculated using a sine function to create a wavy motion as the particles move upwards. The sine function takes the index (i) multiplied by 3 to create a wave pattern, and the result is multiplied by 8 to control the amplitude of the wave. This creates a visually appealing effect of glucose particles moving in a wavy path within the xylem vessel.
      x,
      y + sin(i * 3) * 10,
      10,
      10
    );
    // Outer circle
    // + 15 to make the outer circle slightly lighter than the inner circle, creating a subtle glow effect
    fill(settings.glucoseColour[0] + 15, settings.glucoseColour[1] + 15, settings.glucoseColour[2] + 15, 50);
    ellipse(
      x,
      y + sin(i * 3) * 10,
      20,
      20
    );
  }
  // Glucose particles on the right side of the root
  for (let i = 0; i < height / 45; i++) {
    // Calculate the y position of each glucose particle based on index (i)
    // Each glucose particle is spaced 75 pixels apart vertically, starting from -145
    let x = 140 - ((frameCount * 1 + i * 75) % 100);
    let y = -110 + i * 75;
    // Inner circle
    fill(settings.glucoseColour);
    ellipse(
      // The x position of the glucose particle is calculated using a sine function to create a wavy motion as the particles move upwards. The sine function takes the index (i) multiplied by 3 to create a wave pattern, and the result is multiplied by 8 to control the amplitude of the wave. This creates a visually appealing effect of glucose particles moving in a wavy path within the xylem vessel.
      x,
      y + sin(i * 3) * 10,
      10,
      10
    );
    // Outer circle
    // + 15 to make the outer circle slightly lighter than the inner circle, creating a subtle glow effect
    fill(settings.glucoseColour[0] + 15, settings.glucoseColour[1] + 15, settings.glucoseColour[2] + 15, 50);
    ellipse(
      x,
      y + sin(i * 3) * 10,
      20,
      20
    );
  }
  pop();
}


// ----- Roots Visual -----
function drawRootBackground() {
  // Soil / root environment
  // Microscopic soil texture
  drawSoilParticles();

  // Root tissue with root hairs and vacuoles and water particles moving through the root cells
  drawRootTissue();

  // Xylem carrying water
  drawRootXylem();
}
  function drawSoilParticles() {

  randomSeed(25);

  noStroke();

  for (let i = 0; i < 120; i++) {

    let x = random(width);
    let y = random(height);

    let size = random(8, 28);

    // Different soil particle sizes
    let shade = random(120, 175);

    fill(
      shade + 15,
      shade,
      shade - 20,
      random(70, 150)
    );

    ellipse(
      x,
      y,
      size,
      size
    );
  }

  // Small stones and pebbles
  noStroke();
  fill(116, 164, 180, 45);

  for (let i = 0; i < 45; i++) {
    let size = random(5, 14);
    ellipse(
      random(width),
      random(height),
      size,
      size
    );
  }
}
  function drawRootTissue() {

  push();

  translate(width * 0.48, 200);

  // Outer root
  stroke(117, 91, 62);
  strokeWeight(10);
  fill(184, 157, 117);

  rect(
    -72,
    -180,
    140,
    height - 5,
    20
  );
 
  // Inner root tissue
  stroke(142, 113, 77);
  strokeWeight(3);
  //fill(205, 181, 143);
  //stroke(158, 129, 91);

  // Individual root cells
    for (let i = 0; i < height / 85; i++) {
    strokeWeight(5);
    stroke(117, 91, 62);
    fill(184, 157, 117);
    // Calculate the y position of each root cell based on index (i)
    // Each root cell is spaced 75 pixels apart vertically, starting from -145
    let y = -145 + i * 75;

    // Left root cell
    rect(-77, y, 50, 75, 10);
    // Left root hair
    rect(-125, y + 25, 75, 25, 30);
    // Left inside 
    noStroke();
    rect(-75, y + 10, 45, 60, 10);
    // Root hair vacuoles
    fill(205, 181, 143);
    ellipse(-50, y + 37, random(15, 40), random(10, 60));

    stroke(117, 91, 62);
    fill(184, 157, 117);
    // Right root cell
    rect(27, y, 50, 75, 10);
    // Right root hair
    rect(50, y + 25, 75, 25, 30);
    // Right inside cell
    noStroke();
    rect(30, y + 10, 45, 60, 10);
    // Root hair vacuoles
    fill(205, 181, 143);
    ellipse(52, y + 37, random(15, 40), random(10, 60));
  }

  // Water particles through root cell
  noStroke();
  // Water particles on the left side of the root
  for (let i = 0; i < height / 45; i++) {
    // Calculate the y position of each water particle based on index (i)
    // Each water particle is spaced 75 pixels apart vertically, starting from -145
    let x = (-110) + ((frameCount * 1.5 + i * 75) % 100);
    let y = -110 + i * 75;
    // Inner circle
    fill(settings.waterColour);
    ellipse(
      // The x position of the water particle is calculated using a sine function to create a wavy motion as the particles move upwards. The sine function takes the index (i) multiplied by 3 to create a wave pattern, and the result is multiplied by 8 to control the amplitude of the wave. This creates a visually appealing effect of water particles moving in a wavy path within the xylem vessel.
      x,
      y + sin(i * 3) * 10,
      10,
      10
    );
    // Outer circle
    // + 15 to make the outer circle slightly lighter than the inner circle, creating a subtle glow effect
    fill(settings.waterColour[0] + 15, settings.waterColour[1] + 15, settings.waterColour[2] + 15, 50);
    ellipse(
      x,
      y + sin(i * 3) * 10,
      20,
      20
    );
  }

  // Water particles on the right side of the root
  for (let i = 0; i < height / 45; i++) {
    // Calculate the y position of each water particle based on index (i)
    // Each water particle is spaced 75 pixels apart vertically, starting from -145
    let x = 125 - ((frameCount * 1.5 + i * 75) % 100);
    let y = -110 + i * 75;
    // Inner circle
    fill(settings.waterColour);
    ellipse(
      // The x position of the water particle is calculated using a sine function to create a wavy motion as the particles move upwards. The sine function takes the index (i) multiplied by 3 to create a wave pattern, and the result is multiplied by 8 to control the amplitude of the wave. This creates a visually appealing effect of water particles moving in a wavy path within the xylem vessel.
      x,
      y + sin(i * 3) * 10,
      10,
      10
    );
    // Outer circle
    // + 15 to make the outer circle slightly lighter than the inner circle, creating a subtle glow effect
    fill(settings.waterColour[0] + 15, settings.waterColour[1] + 15, settings.waterColour[2] + 15, 50);
    ellipse(
      x,
      y + sin(i * 3) * 10,
      20,
      20
    );
  }
  pop();
}
  function drawRootXylem() {

  push();

  translate(width * 0.48, 200);

  // Outer vessel wall
  stroke(117, 91, 62);
  strokeWeight(9);
  rect(
    -25,
    -150,
    50,
    height - 10,
    20
  );

  // Hollow interior
  noStroke();
  fill(205, 195, 155);
  rect(
    -20,
    -145,
    40,
    height - 20,
    15
  );


  // Thickened angled xylem wall rings
  stroke(117, 91, 62, 150);
  strokeWeight(4);
  for (let y = -120; y < height - 10; y += 38) {
    line(
      -22,
      y,
      22,
      y + 3
    );
  }

  // Water particles travelling upwards
  noStroke();

  for (let i = 0; i < height / 42; i++) {
    // Calculate the y position of each water particle based on frame count and index
    // height / 42 is used to determine the number of particles to draw based on the height of the screen, ensuring that there are enough particles to fill the phloem vessel
    // (height - 200) is used to offset the starting position of the particles so they start from the bottom of the xylem vessel
    // (frameCount * 1.5 + i * 40) is used to create a continuous upward movement of the particles, with each particle having a different starting position based on its index (i)
    // % height is used to wrap the particles around when they reach the top of the screen, so they reappear at the bottom and continue moving upwards
    let y = (height - 200) - ((frameCount * 1.5 + i * 40) % height);
    // Inner circle
    fill(settings.waterColour);
    ellipse(
      // The x position of the water particle is calculated using a sine function to create a wavy motion as the particles move upwards. The sine function takes the index (i) multiplied by 3 to create a wave pattern, and the result is multiplied by 8 to control the amplitude of the wave. This creates a visually appealing effect of water particles moving in a wavy path within the xylem vessel.
      sin(i * 3) * 10,
      y,
      10,
      10
    );
    // Outer circle
    // + 15 to make the outer circle slightly lighter than the inner circle, creating a subtle glow effect
    fill(settings.waterColour[0] + 15, settings.waterColour[1] + 15, settings.waterColour[2] + 15, 50);
    ellipse(
      sin(i * 3) * 10,
      y,
      20,
      20
    );
  }

  pop();
}