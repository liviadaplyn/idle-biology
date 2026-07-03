/*
Created by: Liv Daplyn
Last updated: 03/07/2026
This code defines the Event Pool
This array contains all possible events that can occur in the game. The higher
the event weight = the more common the event will be, inspired by biological events
e.g drought(30) is 3x more likely than frost(10).
This class allows for the to have a variety of events with varying effects, both
positive and negative, which gives variation to the game.
*/

const EVENT_POOL = [
  new LevelEvent(
    "drought", 
    "🌵 Drought", 
    "Soil moisture is critically low.\nWater uptake is halved.", 
    30, 
    20000,
    () => { 
      plant.waterRate *= 0.5; 
    },
    () => { 
      plant.waterRate *= 2; 
    }
  ),
  new LevelEvent(
    "storm", 
    "⛈ Storm",
    "Heavy rain.\nwater is abundant, but low light reduces photosynthesis.",
    25,
    15000,
    () => {
      plant.waterRate *= 2;
      plant.glucoseRate *= 0.4;
    },
    () => {
      plant.waterRate *= 0.5;
      plant.glucoseRate /= 0.4;
    }
  ),
  new LevelEvent(
    "frost",
    "❄️ Frost",
    "Freezing temperatures.\nAll processes are slowed significantly.",
    15,
    25000,
    () => {
      plant.glucoseRate *= 0.2;
      plant.waterRate *= 0.2;
    },
    () => {
      plant.glucoseRate /= 0.2;
      plant.waterRate /= 0.2;
    }
  ),
  new LevelEvent(
    "perfect",
    "☀️ Ideal Conditions",
    "Warm sun, moist soil.\nAll production rates are boosted.",
    20,
    12000,
    () => {
      plant.glucoseRate *= 1.5;
      plant.waterRate *= 1.5;
    },
    () => {
      plant.glucoseRate /= 1.5;
      plant.waterRate /= 1.5;
    }
  ),
  new LevelEvent(
    "herbivore",
    "🐛 Herbivore Attack",
    "Insects are eating your leaves.\nPhotosynthesis is reduced.",
    10,
    18000,
    () => {
      plant.glucoseRate *= 0.6;
    },
    () => {
      plant.glucoseRate /= 0.6;
    }
  ),
  new LevelEvent(
    "fungi",
    "🍄 Fungal Bloom",
    "Fungus network is thriving.\nNutrient absorption is surged.",
    10,
    10000,
    () => {
      plant.minerals += 20;
      plant.water += 200;
      plant.glucose += 200;
    },
    () => { }, // one-time bonus, nothing to undo
  ),
];