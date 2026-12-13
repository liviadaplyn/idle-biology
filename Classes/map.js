/*
Created by: Liv Daplyn
Last updated: 08/12/2026
This code defines the Map class
This class encapsulates the state and behavior of the map screen in the game.
This class allows for the player to have multiple plants.
*/

class MapScreen {
    constructor(plantArray) {
        this.x = width / 3 + 25;
        this.y = height / 3 + 25;
        this.w = width / 3;
        this.h = height / 3;

        this.plantArray = plantArray;
        this.currentPlant = plantArray[0].name;
        this.newPlantButton = new Upgrade(
            90, // x
            100, // y
            "add_new_plant", // id
            "New Plant", // name
            "Adds a new plant to your collection!", // description
            "MapScreen", // zone
            500, // water cost
            500, // glucose cost
            1, // cost increase
            (plant) => { }, // no effect manual call addNewPlant();
            null, // No maximum level for this upgrade
            0 // start level
        );

        randomSeed(15);
        for (let i = 0; i < this.plantArray.length; i++) {
            this.pinX = random(this.x, this.x + this.w);
            this.pinY = random(this.y, this.y + this.h);
            this.plantArray[i].pin = new MapPin(this.pinX, this.pinY, 25, 25, i);
        }
    }

    draw() {
        noStroke();
        // sand land
        fill(250, 232, 171);
        rect(this.x - 50, this.y - 50, this.w / 3, this.h / 1.5, 20); //top
        rect(this.x + (this.w / 2), this.y + this.h - 50, this.w / 1.5, this.h / 2, 20); //bottom
        // grass land
        fill(147, 186, 77);
        rect(this.x - 30, this.y + 30, this.w, this.h, 20); //bottom
        rect(this.x + 30, this.y - 30, this.w, this.h, 20); //top

        for (let i = 0; i < this.plantArray.length; i++) {
            this.plantArray[i].pin.enable();
            this.plantArray[i].pin.draw();
        }

        if (this.newPlantButton.isUnlocked(plant)) {
            this.newPlantButton.enable();
            this.newPlantButton.draw();
        }

    }

    hide() {
        this.newPlantButton.disable();
        for (let i = 0; i < this.plantArray.length; i++) {
            this.plantArray[i].pin.disable();
        }
    }

    windowResize(width, height) {
        this.updatePosition(width, height);
        this.updateSize(width, height);
    }

    updateSize(width, height) {
        this.w = width / 3;
        this.h = height / 3;
    }

    updatePosition(width, height) {
        this.x = width / 3;
        this.y = height / 3;
    }

    mouseClicked(mouseX, mouseY) {
        if (this.newPlantButton.isPressed(mouseX, mouseY)) { // new plant button button
            this.newPlantButton.purchase(plant);
            this.addNewPlant();
            return;
        }
         for (let i = 0; i < this.plantArray.length; i++) {
            if (this.plantArray[i].pin.isPressed(mouseX, mouseY)) {
                this.currentPlant = this.plantArray[i].name;
                print("Switch to " + this.currentPlant.name);
                plant = this.currentPlant;
                return;
            }
        }
    }

    addNewPlant() {
        let length = this.plantArray.length;
        let plant = new Plant(length);
        this.plantArray.push(plant);
        this.pinX = random(this.x, this.x + this.w);
        this.pinY = random(this.y, this.y + this.h);
        this.plantArray[length].pin = new MapPin(this.pinX, this.pinY, 25, 25, length);
    }

    save() {
        // for (let i = 0; i < this.plantArray.length; i++) {
        //     this.plantArray[i].save();
        // }

        const mapSave = {
            map: {
                plantArray: this.plantArray,
                arrayLength: this.plantArray.length,
                currentPlant: this.currentPlant,
                
            },
            newPlantButton: {
                    level: this.newPlantButton.currentLevel,
                    waterCost: this.newPlantButton.waterCost,
                    glucoseCost: this.newPlantButton.glucoseCost,
                    isUnlocked: this.newPlantButton.unLocked
                }
        };

        for (let i = 0; i < this.plantArray.length; i++) {
            this.plantArray[i].save();
        }

        localStorage.setItem("Map Save", JSON.stringify(mapSave));
    }

    load() {
        // const data = { name: "", glucose: 9};
        // const newPlant = Plant.fromJson(data);
        const savedState = localStorage.getItem("Map Save");
        if (savedState) {
            const mapSave = JSON.parse(savedState);
            // this.plantArray = mapSave.map.plantArray;
            this.currentPlant = mapSave.map.currentPlant;
            // // this.newPlantButton.currentLevel = mapSave.newPlantButton.level;
            // this.newPlantButton.waterCost = mapSave.newPlantButton.waterCost;
            // this.newPlantButton.glucoseCost = mapSave.newPlantButton.glucoseCost;
            // this.newPlantButton.isUnlocked = mapSave.newPlantButton.isUnlocked;
            

            for (let i = 0; i < mapSave.arrayLength; i++) {
            this.plantArray[i].load(i);
            this.pinX = random(this.x, this.x + this.w);
            this.pinY = random(this.y, this.y + this.h);
            this.plantArray[i].pin = new MapPin(this.pinX, this.pinY, 25, 25, i);
        }
        }
    }

    reset() {

        this.plantArray = [];
        this.plantArray[0] = new Plant("My Plant"); // Create a new Plant object with the name "My Plant"
    }
}