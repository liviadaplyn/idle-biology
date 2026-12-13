/*
Created by: Liv Daplyn
Last updated: 06/12/2026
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
      fill(settings.uiColour);
      noStroke();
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
      fill(settings.avatarColour);
      stroke(0);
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
      fill(settings.avatarColour);
      stroke(0);
      ellipse(this.x, this.y, this.w, this.h);
      fill(0);
      noStroke();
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

class TextButton extends Button {
  constructor(x, y, w, h, label, exampleInput) {
    let corner = 10;
    super(x, y, w, h, corner, label);
    //calls parent class
    this.textInput = exampleInput;
    this.buttonInput = createInput('');
    this.buttonInput.position(this.x + 15, this.y + 10);
    this.buttonInput.hide();

    this.editing = false;
  }

  draw() {
    if (this.enabled) {
      fill(settings.uiColour);
      noStroke();
      rect(this.x, this.y, this.w, this.h, this.corner);
      fill(0);
      textAlign(CENTER, CENTER);
      textSize(20);
      text(this.label + ": " + this.textInput, this.x + this.w / 2, this.y + this.h / 2);

      if (this.editing == true) {
        this.buttonInput.show();
      } else {
        this.buttonInput.hide();
      }
    }
  }

  isPressed(mousex, mousey) {
    if (!this.enabled) return false;
    //can only be pressed if enabled
    if (this.checkClick(mousex, mousey)) {
      clickSfx.play();
      if (this.editing == false) {
                this.editing = true;
            }
            else {
                this.editing = false;
            }
      return true;
    }
    return false;
  }

  getInput() {
    this.textInput = this.buttonInput.value();
    return this.textInput;
  }

  disable() {
    this.enabled = false;
    this.editing = false;
    this.buttonInput.hide();
    return this.enabled;
    // stops the button from being seen and functional
  }
}

class ColourButton extends Button {
  constructor(x, y, w, h, label, colour) {
    let corner = 10;
    super(x, y, w, h, corner, label);
    //calls parent class
    this.colour = colour;
    this.colourPicker = createColorPicker(this.colour);
    this.colourPicker.position(this.x + 10, this.y + 10);
    this.colourPicker.size(this.w - 20, this.h - 20);
    this.colourPicker.hide();
  }

  draw() {
    if (this.enabled) {
      fill(settings.uiColour);
      noStroke();
      rect(this.x, this.y, this.w, this.h, this.corner);
      
      this.colourPicker.show();
      this.colour = this.colourPicker.color();
    }
  }

  getColour() {
    this.colour = this.colourPicker.color();
    return this.colour;
  }

  changeColour(newColour) {
    this.colour = newColour;
    // this.colourPicker.color(this.colour);
    this.colourPicker.value(this.colour.toString('#rrggbb'))
    return;
  }

  disable() {
    this.enabled = false;
    this.colourPicker.hide();
    return this.enabled;
    // stops the button from being seen and functional
  }
}

class SliderButton extends Button {
  constructor(x, y, w, h, label, minValue, maxValue, startingValue) {
    let corner = 10;
    super(x, y, w, h, corner, label);
    //calls parent class
    this.minValue = minValue;
    this.maxValue = maxValue;
    this.startingValue = startingValue;
    this.step = this.maxValue / 10; // step size for the slider, can be adjusted as needed
    this.slider = createSlider(this.minValue, this.maxValue, this.startingValue, this.step);
    this.slider.position(this.x + 10, this.y + this.h / 2 ); // position the slider in the middle of the button
    this.slider.size(this.w - 20); // make the slider slightly smaller than the button width
    this.slider.hide();
  }

  draw() {
    if (this.enabled) {
      fill(settings.uiColour);
      noStroke();
      rect(this.x, this.y, this.w, this.h, this.corner);
      
      textAlign(CENTER, CENTER);
      textSize(16);
      fill(0);
      text(this.label + ": " + this.slider.value(), this.x + this.w / 2, this.y + this.h / 2 - 10);

      this.slider.show();
    }
  }

  getValue() {
    return this.slider.value();
  }

  disable() {
    this.enabled = false;
    this.slider.hide();
    return this.enabled;
    // stops the button from being seen and functional
  }
}

class TutorialCard extends Button {
  constructor(x, y, w, h, title, type, description) {
    let corner = 10;
    super(x, y, w, h, corner, title);
    //calls parent class
    this.type = type;
    // type can be start, middle or end, which determines the button's function in the tutorial
    this.description = description;

    this.exitButton = new Ellipse(this.x + this.w - 5, this.y + 5, 30, 30, "X");
    this.leftArrow = new Arrow(this.x - 10, this.y + this.h / 2 - 15, -30, 30, "left", "<");
    this.rightArrow = new Arrow(this.x + this.w + 10, this.y + this.h / 2 - 15, 30, 30, "right", ">");
  }

  draw() {
    if (this.enabled) {
      fill(settings.avatarColour);
      stroke(0);
      strokeWeight(1);
      rect(this.x, this.y, this.w, this.h, this.corner);
      
      textAlign(CENTER, CENTER);
      textSize(16);
      fill(0);
      noStroke();
      text(this.label, this.x + this.w / 2, this.y + 20);
      textAlign(CENTER, TOP);
      textSize(11);
      text(this.description, this.x + this.w / 2, this.y + 35);
      // draws the button with title and description

      this.exitButton.enable();
      this.exitButton.draw();

      if (this.type == "start") {
        // if the button is a start button, it will start the tutorial when pressed
        this.rightArrow.enable();
        this.rightArrow.draw();
      }
      else if (this.type == "middle") {
        // if the button is a middle button, it will go to the next step of the tutorial when pressed
        this.leftArrow.enable();
        this.leftArrow.draw();
        this.rightArrow.enable();
        this.rightArrow.draw();
      }
      else if (this.type == "end") {
        // if the button is an end button, it will end the tutorial when pressed
        this.leftArrow.enable();
        this.leftArrow.draw();
      }
    }
  }

  isPressed(mousex, mousey) {
    if (!this.enabled) return false;
    //can only be pressed if enabled
    if (this.exitButton.isPressed(mousex, mousey)) {
      clickSfx.play();
      return "exit";
    }
    if (this.leftArrow.isPressed(mousex, mousey)) {
      clickSfx.play();
      return "left";
    }
    if (this.rightArrow.isPressed(mousex, mousey)) {
      clickSfx.play();
      return "right";
    }
    return false;
  }
}

class MapPin extends Button {
  constructor(x, y, w, h, label) {
    let corner = 10;
    super(x, y, w, h, corner, label);
    this.diameter = w;
    this.radius = w / 2;
  }

  draw() {
    if (this.enable) {
      noStroke();
      fill(settings.avatarColour);
      circle(this.x, this.y, this.w,)
      triangle(
        this.x - this.radius, this.y+3,
        this.x + this.radius, this.y+3,
        this.x, this.y + this.diameter
      );
      fill(0);
      noStroke();
      textAlign(CENTER, CENTER);
      textSize(11);
      text(this.label, this.x, this.y)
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
      mousex > this.x - this.radius &&
      mousex < this.x + this.radius &&
      mousey > this.y - this.radius &&
      mousey < this.y + this.radius
    )
  }
}