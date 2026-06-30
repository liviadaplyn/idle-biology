// Event class definition
// This class encapsulates the state and behavior of an event in the simulation

class LevelEvent {
  constructor(id, label, description, weight, duration, onStart, onEnd) {
    this.id = id;
    this.label = label;
    this.description = description;
    this.weight = weight;
    this.duration = duration;
    this.onStartEffect = onStart;
    this.onEndEffect = onEnd;
    this.active = false;
    this.startTime = null;
  }
  startEvent(plant) {
    this.active = true;
    this.startTime = Date.now();
    this.onStartEffect(plant);
    this.eventBox = true; // Show the event box when the event starts
    this.drawEvent();
  }
  endEvent(plant) {
    this.active = false;
    this.onEndEffect(plant);
  }
  isExpired() {
    if (!this.active) return false;
    if (Date.now() - this.startTime >= this.duration) {
      this.endEvent(plant);
      return true;
    }
    return false;
  }
  drawEvent() {
    // Calculate dimensions and positions for the event box
    let eventBoxWidth = width - 50;
    let eventBoxHeight = 75;
    let eventBoxX = 25;
    let eventBoxY = height - 100;
    // Calculate the length of the label text to adjust the position of the description text
    let textLength = this.label.length * (width / 40); // Approximate width of the label text
    // Draw the event box with a semi-transparent background and rounded corners
    fill(90, 160, 110, 150);
    rect(eventBoxX, eventBoxY, eventBoxWidth, eventBoxHeight, 25);
    fill(0);
    textAlign(LEFT, CENTER);
    // Adjust text size based on screen width for better readability
    // Stop the description text from showing if the screen width is too small
    if (width < 500) {
      textSize(width / 15);
      text(this.label, eventBoxX + 25, eventBoxY + eventBoxHeight / 2);
    } else {
      textSize(width / 30);
      text(this.label, eventBoxX + 25, eventBoxY + eventBoxHeight / 2);
      textSize(width / 50);
      text(this.description, eventBoxX + textLength, eventBoxY + eventBoxHeight / 2);
    }
    textSize(width / 30);
  }
}