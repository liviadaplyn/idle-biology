/*
Created by: Liv Daplyn
Last updated: 07/10/2026
This code defines the journalEntry class
This class encapsulates the state and behavior of a journal entry in the game, to allow
player to learn about their plant's biological progress and experiences.
This class allows for the player to interact with the game to learn about their plant's
development and unique moments, creating a personalized narrative experience.
*/

class journalEntry {
    constructor(x, y, title, description, unlockLevel) {
        //coordinate of top left hand corner
        this.x = x;
        this.y = y;
        // width and height
        this.w = window.innerWidth - 150; // Leave some margin from the edges
        this.h = 100;
        // entry details
        this.title = title;
        this.description = description;
        this.unlockLevel = unlockLevel;
        this.unlocked = false; // entry is initially locked
    }

    isUnlocked() {
        if (plant.level >= this.unlockLevel) {
            this.unlocked = true;
            return this.unlocked;
        }
        return this.unlocked;
    }

    draw() {
        // appearance changes depending on whether the entry is unlocked
        if (this.isUnlocked()) {
            fill(135, 224, 126, 150);
            rect(this.x, this.y, this.w, this.h, 10);
            fill(0);
            textAlign(LEFT, CENTER);
            textSize(16);
            text("📖 " + this.title, this.x + 15, this.y + 25);
            textSize(12);
            this.textMargin = this.w / 6; // Margin for text wrapping
            if (this.description.length > this.textMargin) { 
                // If the description is too long, split it into multiple lines
                text(this.description.substring(0, this.textMargin), this.x + 15, this.y + 45);
                text(this.description.substring(this.textMargin, this.textMargin * 2), this.x + 15, this.y + 60);
                text(this.description.substring(this.textMargin * 2, this.textMargin * 3), this.x + 15, this.y + 75);
                text(this.description.substring(this.textMargin * 3, this.textMargin * 4), this.x + 15, this.y + 90);
            }
            else {
                text(this.description, this.x + 15, this.y + 50);
            }
        }
        else {
            fill(75, 75, 75, 100);
            rect(this.x, this.y, this.w, this.h, 10);
            fill(0);
            textAlign(LEFT, CENTER);
            textSize(16);
            text("🔒 " + this.title, this.x + 20, this.y + 25);
            textSize(12);
            text("Reach plant level " + this.unlockLevel + " to discover this entry.", this.x + 20, this.y + 50);
        }
    }

    windowResized(newW) {
        // updates the button's width when the window is resized
        this.w = newW;
    }
}