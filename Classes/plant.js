/*
Created by: Liv Daplyn
Last updated: 06/10/2026
This code defines the Plant class
This class encapsulates the state and behavior of a plant in the game, it is the main
class in which every other interacts with to implement effects ect.
This class allows for the game to change idle rates and effects in order to create
a successful idle game that immitates real biology.
*/

class Plant {
  constructor(givenName) {
    // Initialize plant properties
    this.name = givenName;
    this.level = 1;
    this.xp = 0;
    this.glucose = 100;
    this.water = 100;
    this.minerals = 10;
    this.glucoseRate = 1;
    this.waterRate = 1;
    this.mineralRate = 0.5;
    this.transpirationRate = 0;
    this.light = 100;
    this.co2 = 100;
    this.health = 100;
    this.growth = 5;
    this.season = "summer";
    this.upgrades = UPGRADE_POOL;
    this.dayCount = 0;
    this.lastSaved = new Date();

    this.pin; // map pin
  }

  static fromJson(jsonString) {
    const values = JSON.parse(jsonString);
    const newPlant = new Plant(values.name);
    newPlant.glucose = values.glucose;
  }

  update(deltaTime) {
    // Update plant state based on time passed
    // called every frame with deltaTime in milliseconds
    this.photosynthesize();
    this.absorbWater();
    this.absorbMinerals();
    this.checkLevelUp();
  }

  photosynthesize() {
    // Photosynthesis rate is affected by light, water, and CO2 levels
    // limitingFactor is the minimum of light, water, and CO2
    // glucose gained is proportional to limitingFactor
    let limitingFactor = Math.min(this.light, this.water, this.co2);
    let glucoseGained = (deltaTime / 1000) * this.glucoseRate * (limitingFactor / 100);
    this.glucose += glucoseGained;
  }

  absorbWater() {
    // Water absorption is affected by water availability and transpiration rate
    // water gained is proportional to waterRate, water lost is proportional to transpirationRate
    let waterGained = (deltaTime / 1000) * this.waterRate;
    this.water += waterGained;
    let waterLost = (deltaTime / 1000) * this.transpirationRate;
    this.water -= waterLost;
  }

  absorbMinerals() {
    // Mineral absorption is affected by mineral availability and root efficiency
    // minerals gained is proportional to mineralRate
    let mineralsGained = (deltaTime / 1000) * this.mineralRate;
    this.minerals += mineralsGained;
  }

  checkLevelUp() {
    // Level up occurs when xp exceeds a threshold based on current level
    let xpRequired = this.level * 100;
    if (this.xp >= xpRequired) {
        // Increase level, reset xp, and trigger event any level-up events
        this.level++;
        triggerEvent();
        levelUpSfx.play();
    }
  }

  drawUpgrades() {
    // Draw the upgrade buttons on the screen
    for (let i = 0; i < this.upgrades.length; i++) {
      if (currentScreen == this.upgrades[i].screen) {
        if (this.upgrades[i].isUnlocked(plant)) {
          this.upgrades[i].enable();
          this.upgrades[i].draw();
        }
      }
      if (currentScreen != this.upgrades[i].screen) {
        this.upgrades[i].disable();
      }
    }
  }

  mouseClicked() {
    // Check if a button was clicked and trigger the corresponding action
    for (let i = 0; i < this.upgrades.length; i++) {
      if (this.upgrades[i].isPressed(mouseX, mouseY)) {
        this.upgrades[i].purchase(plant);
        return;
      }
    }
  }

  save() {
    const plantSave = {
    plant: {
      name: this.name,
      level: this.level,
      xp: this.xp,
      glucose: this.glucose,
      water: this.water,
      minerals: this.minerals,
      glucoseRate: this.glucoseRate,
      waterRate: this.waterRate,
      mineralRate: this.mineralRate,
      transpirationRate: this.transpirationRate,
      light: this.light,
      co2: this.co2,
      health: this.health,
      growth: this.growth,
      season: this.season,
      dayCount: this.dayCount,
      lastSaved: new Date(), // Update the last saved time to the current time
      pin: this.pin
    },
    upgrades: this.upgrades.map( upgrade => ({
      level: upgrade.currentLevel,
      waterCost: upgrade.waterCost,
      glucoseCost: upgrade.glucoseCost,
      isUnlocked: upgrade.unLocked
    }))
  };
  localStorage.setItem("PlantSave: " + this.name, JSON.stringify(plantSave));
  }

  load(i) {
    // Load the game state from local storage, if it exists
    const savedState = localStorage.getItem("PlantSave: " + i);
    if (savedState) {
      const plantSave = JSON.parse(savedState);
      calculateOfflineProgress(plantSave); // Calculate offline progress before loading the saved state
      this.name = plantSave.plant.name;
      this.level = plantSave.plant.level;
      this.xp = plantSave.plant.xp;
      this.glucose = plantSave.plant.glucose;
      this.water = plantSave.plant.water;
      this.minerals = plantSave.plant.minerals;
      this.glucoseRate = plantSave.plant.glucoseRate;
      this.waterRate = plantSave.plant.waterRate;
      this.mineralRate = plantSave.plant.mineralRate;
      this.transpirationRate = plantSave.plant.transpirationRate;
      this.light = plantSave.plant.light;
      this.co2 = plantSave.plant.co2;
      this.health = plantSave.plant.health;
      this.growth = plantSave.plant.growth;
      this.season = plantSave.plant.season;
      this.dayCount = plantSave.plant.dayCount;
      this.lastSaved = plantSave.plant.lastSaved;
      this.pin = plantSave.plant.pin;
      
      for (let i = 0; i < this.upgrades.length; i++) {
        this.upgrades[i].currentLevel = plantSave.upgrades[i].level;
        this.upgrades[i].waterCost = plantSave.upgrades[i].waterCost;
        this.upgrades[i].glucoseCost = plantSave.upgrades[i].glucoseCost;
        this.upgrades[i].unLocked = plantSave.upgrades[i].isUnlocked;
      }
    }
  }
}