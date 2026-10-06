/*
Created by: Liv Daplyn
Last updated: 30/09/2026
This code defines the Button class
This class creates a button with a label and a hit box. 
It can be enabled or disabled, and the appearance changes depending on the state.
This class allows for user interaction within the game, which engages the player
as they can personalise their experience to themseleves
*/

class Button {
  constructor(x, y, w, h, corner, label) {
    //coordinate of top left hand corner
    this.x = x;
    this.y = y;
    // width and height
    this.w = w;
    this.h = h;
    // corner radius for rounded corners
    this.corner = corner; 
    // label for the button
    this.label = label; 
    // enabled state of the button
    this.enabled = false; 
  }

  draw() {
    // appearance changes depending on enabled state
    if (this.enabled) {
      fill(90, 160, 110);
      rect(this.x, this.y, this.w, this.h, this.corner);
      fill(0);
      textAlign(CENTER, CENTER);
      textSize(20);
      text(this.label, this.x + this.w / 2, this.y + this.h / 2);
      //draws button with text centered in it
    }
  }

  isPressed(mousex, mousey) {    
    if (!this.enabled) return false;
    //can only be pressed if enabled
    if (this.checkClick(mousex, mousey)) {
      clickSfx.play();
      return true;
    }
    return false;
  }

  checkClick(mousex, mousey) {
    if (!this.enabled) return false;
    //can only be pressed if enabled
    return (
      //hit box is the rectangle of the button with a 5 pixel margin
      mousex > this.x - 5 &&
      mousex < this.x + 5 + this.w &&
      mousey > this.y - 5 &&
      mousey < this.y + 5 + this.h
    )
  }

  disable() {
    this.enabled = false;
    return this.enabled;
    // stops the button from being seen and functional
  }
  enable() {
    this.enabled = true;
    return this.enabled;
    // allows the button to be used and seen
  }

  windowResized(newX, newY) {
    // updates the button's position when the window is resized
    this.x = newX;
    this.y = newY;
  }
}

class Arrow extends Button {
  constructor(x, y, w, h, direction, label) {
    let corner = 0;
    super(x, y, w, h, corner, label);
    //calls parent class
    this.direction = direction;
    //direction can be left, right, up or down
  }

  draw() {
    if (this.enabled) {
      stroke(255);
      strokeWeight(3);
      fill(0, 200, 130);
      triangle(
        this.x,
        this.y,
        this.x + this.w,
        this.y + this.h / 2,
        this.x,
        this.y + this.h
      );
    } // draws triangle button
  }

  isPressed(mousex, mousey) {
    if (!this.enabled) return false;
    //can only be pressed if enabled
    
    if (this.direction == "right") {
      return (
        //hit box is right of x,y coordinate
        mousex > this.x - 5 &&
        mousex < this.x + 5 + this.w + 5 &&
        mousey > this.y - 5 &&
        mousey < this.y + 5 + this.h + 5
      );
    }
    if (this.direction == "left") {
      return (
        //hit box is left of x,y coordinate
        mousex < this.x - 5 &&
        mousex > this.x + 5 + this.w - 5 &&
        mousey > this.y - 5 &&
        mousey < this.y + 5 + this.h + 5
      );
    }
  }
}

class Ellipse extends Button {
  constructor(x, y, w, h, label) {
    //x, y -> coordinate of circle centre
    let corner = 0;
    super(x, y, w, h, corner, label);
    //calls parent class
  }

  draw() {
    // appearance changes depending on enabled state
    if (this.enabled) {
      fill(0, 200, 130);
      strokeWeight(3);
      stroke(255);
      ellipse(this.x, this.y, this.w, this.h);
      strokeWeight(1);
      fill(255);
      textAlign(CENTER, CENTER);
      text(this.label, this.x, this.y+1);
      //draws ellipse with label centered
    }
  }

  isPressed(mousex, mousey) {
    if (!this.enabled) return false;
    //can only be pressed when enabled
    
    this.wMargin = (this.w / 3) * 2;
    this.hMargin = (this.h / 3) * 2;
    //creates square hit box around ellipse

    return (
      mousex > this.x - this.wMargin &&
      mousex < this.x + this.wMargin &&
      mousey > this.y - this.hMargin &&
      mousey < this.y + this.hMargin
    );
  }
}


/**function buttonInitialise() {
  homeButton = new Button(
    20, 
    80, 
    40, 
    40, 
    "", 
    "13"
  );
  shootsButton = new Button(
    20, 
    140, 
    40, 
    40, 
    "", 
    "13"
  );
  rootsButton = new Button(
    20, 
    200, 
    40, 
    40, 
    "", 
    "13"
  );
}

function mouseClicked() {
  if (homeButton.isPressed(mouseX, mouseY)) {
      gameState = "home"
      return;
    }
  if (shootsButton.isPressed(mouseX, mouseY)) {
      gameState = "shoots"
      return;
    }
  if (rootsButton.isPressed(mouseX, mouseY)) {
      gameState = "roots"
      return;
    }
}

let gameState = "home"
let homeButton;
let shootsButton;
let rootsButton;

  buttonInitialise();
  if (gameState == "home") {
    background(190, 240, 200);
  }
  if (gameState == "shoots") {
    background(87, 217, 137);
  }
  if (gameState == "roots") {
    background(150, 130, 90);
  }

    


homeButton.enable();
  homeButton.draw();
  //rect(20, 80, 40, 40, 10); pause / setteings / home
  shootsButton.enable();
  shootsButton.draw();
  //rect(20, 140, 40, 40, 10); shoots
  rootsButton.enable();
  rootsButton.draw();
  //rect(20, 200, 40, 40, 10); roots **/