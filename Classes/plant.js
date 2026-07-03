/*
Created by: Liv Daplyn
Last updated: 03/07/2026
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
    this.upgrades = {};
    this.dayCount = 0;
    this.lastSaved = new Date();
  }
  update(deltaTime) {
    // Update plant state based on time passed
    // called every frame with deltaTime in milliseconds
    this.photosynthesize();
    this.absorbWater();
    this.absorbMinerals();
    this.timePasses(deltaTime);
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
    }
  }
  applyEvent(event) {}
  removeEvent(event) {}
  save() {}
  load() {}
  timePasses(deltaTime) {
    // Update day count based on deltaTime
    this.dayCount += deltaTime / 1000 / 60 / 60 / 24; // convert ms to days
    // Update season based on dayCount
  }
  calculateOffline() {}
}