/*
Created by: Liv Daplyn
Last updated: 30/09/2026
This code defines the Upgrade class
This class encapsulates the state and behavior of an upgrade in the game, to allow
player to improve their plant and progress in the game.
This class allows for the player interact with the game to improve their plant
in the ways that they want to, creating a unique play due to player choices.
*/

class Upgrade extends Button {
    constructor(x, y, givenId, givenName, givenDescription, givenZone, givenWaterCost, givenGlucoseCost, givenCostInc, givenEffect, givenMax, givenLevel){
        // Pass the variables to the parent class Button
        super(x, y, 150, 75, 20, "Upgrade\n" + givenName);
        // Initialise the upgrade properties
        this.id = givenId;
        this.name = givenName;
        this.description = givenDescription;
        this.screen = givenZone;
        this.waterCost = givenWaterCost;
        this.glucoseCost = givenGlucoseCost;
        this.costIncrease = givenCostInc;
        this.effect = givenEffect;
        this.currentLevel = 0;
        this.maxLevel = givenMax;
        this.unlockedLevel = givenLevel;
        this.unLocked = false;
    }
    getCost() {
        // Calculate the cost of the upgrade based on its current level and cost increase
        return {
            water: int(this.waterCost * (this.costIncrease * this.currentLevel)),
            glucose: int(this.glucoseCost * (this.costIncrease * this.currentLevel))
        };
    }
    isAffordable(plant) {
        // Check if the plant has enough resources to afford the upgrade
        const cost = this.getCost();
        return plant.water >= cost.water && plant.glucose >= cost.glucose;
    }
    isUnlocked(plant) {
        // Check if the upgrade is unlocked based on the plant's current level
        if (plant.level >= this.unlockedLevel) {
            this.unLocked = true;
            this.enabled = true; 
            // Enable the button if the upgrade is unlocked
            return this.unLocked;
        } else {
            this.unLocked = false;
            this.enabled = false; 
            // Disable the button if the upgrade is not unlocked
            return this.unLocked;
        }
    }
    purchase(plant) {
        // Check if the upgrade is affordable and unlocked before applying the effect
        if (this.isAffordable(plant) && this.unLocked) {
            // Deduct the cost from the plant's resources and apply the upgrade effect
            const cost = this.getCost();
            plant.water -= cost.water;
            plant.glucose -= cost.glucose;
            this.currentLevel++;
            this.effect(plant); // Apply the upgrade effect to the plant
            plant.xp += 10; // Increase XP when an upgrade is purchased 
        }
    }
    draw() {
        // Draw the upgrade button and its details on the screen
        // appearance changes depending on enabled state
        const cost = this.getCost();
        if (this.enabled && this.unLocked) {
            if (this.isAffordable(plant)) {
                fill(settings.uiColour);
            } else {
                let dimmedColour = settings.uiColour;
                dimmedColour.setAlpha(100);
                fill(dimmedColour); // Use the dimmed UI colour if not affordable
                dimmedColour.setAlpha(255); // Reset the alpha value for future use
            }
            rect(this.x, this.y, this.w, this.h, this.corner);
            fill(0);
            textAlign(CENTER, CENTER);
            text(this.label  + "\nG: " + cost.glucose + "\nW: " + cost.water, this.x + this.w / 2, this.y + this.h / 2);
            //draws button with text centered in it
        }
    }
}