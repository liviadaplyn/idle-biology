/*
Created by: Liv Daplyn
Last updated: 06/12/2026
This code defines the Tutorial class
This class encapsulates the state and behavior of the tutorial in the game.
This class allows for the game to provide guidance to new players.
*/

class Tutorial {
  constructor() {
    //x, y, w, h, title, type, description
    this.tutorialSteps = [
        new TutorialCard(width / 3, 100, 150, 100, "Welcome!", "start", "Easily watch your glucose\n and water levels rise and\n fall as you grow your\n plant and level up."),
        new TutorialCard(width / 3, 100, 150, 100, "Shoots Page", "middle", "This is the shoots page!\n Here you can upgrade your\n shoots and watch them grow!"),
        new TutorialCard(width / 3, 200, 150, 100, "Roots Page", "middle", "This is the roots page!\n Here you can upgrade your\n roots and watch them grow!"),
        new TutorialCard(width / 3, 300, 150, 100, "Biological Journal", "middle", "This is the journal page!\n Here you can view your\n entries and level up!"),
        new TutorialCard(width / 3, 400, 150, 100, "Settings Page", "middle", "This is the settings page!\n Here you can change your\n profile, audio settings and\n colour scheme!"),
        new TutorialCard(width / 3, 500, 150, 100, "Home Page", "end", "This is the home page!\n Here you can view your plant,\n events and level up!")
    ];
    this.currentStep = 0;
    this.isActive = false;
  }

  draw() {
    if (this.isActive) {
        // Draws each card on the screen
        for (let i = 0; i < this.tutorialSteps.length; i++) {
            if (this.currentStep == i) {
                this.tutorialSteps[i].enable();
                this.tutorialSteps[i].draw();
            }
            else {
                this.tutorialSteps[i].disable();
            }
        }
    }
  }

  mouseClicked() {
    if ( this.tutorialSteps[this.currentStep].isPressed(mouseX, mouseY) != false ) {
        if (this.tutorialSteps[this.currentStep].isPressed(mouseX, mouseY) == "exit") {
            this.stop();
        }
        if (this.tutorialSteps[this.currentStep].isPressed(mouseX, mouseY) == "left") {
            this.lastStep();
        }
        if (this.tutorialSteps[this.currentStep].isPressed(mouseX, mouseY) == "right") {
            this.nextStep();
        }
        this.switchScreen();
        return;
    }
    return;
  }

  stop() {
    this.isActive = false;
    this.currentStep = 0;
    for (let i = 0; i < this.tutorialSteps.length; i++) {
      this.tutorialSteps[i].disable();
    }
  }

  lastStep() {
    this.tutorialSteps[this.currentStep].disable();
    this.currentStep--;
    this.tutorialSteps[this.currentStep].enable();
  }

  nextStep() {
    this.tutorialSteps[this.currentStep].disable();
    this.currentStep++;
    this.tutorialSteps[this.currentStep].enable();
  }

  start() {
    this.isActive = true;
    this.currentStep = 0;
    currentScreen = "Home";
    this.draw();
  }

  switchScreen() {
    if (this.tutorialSteps[this.currentStep].label == "Home Page" ) {
      currentScreen = "Home";
    }
    if (this.tutorialSteps[this.currentStep].label == "Shoots Page" ) {
      currentScreen = "Shoots";
    }
    if (this.tutorialSteps[this.currentStep].label == "Roots Page" ) {
      currentScreen = "Roots";
    }
    if (this.tutorialSteps[this.currentStep].label == "Biological Journal" ) {
      currentScreen = "Journal";
    }
    if (this.tutorialSteps[this.currentStep].label == "Settings Page" ) {
      currentScreen = "Settings";
    }
  }
}