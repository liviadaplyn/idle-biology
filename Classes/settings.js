/*
Created by: Liv Daplyn
Last updated: 05/12/2026
This code defines the Settings class
This class encapsulates the state and behavior of a settings screen in the game.
This class allows for the game to personalise settings like audio in order to create
a personalised and adaptive game that is available for all to use.
*/

class Settings {
  constructor(bgm, clickSfx, levelUpSfx) {
    //AUDIO
    this.bgm = bgm;
    this.clickSfx = clickSfx;
    this. levelUpSfx = levelUpSfx;
    //default volumes
    this.bgmVolume = 0.1;
    this.clickVolume = 0.5;
    this.levelVolume = 0.3;
    // boolean muted
    this.muted = false;
    this.muteButton;
    // sliders
    this.bgmSlider;
    this.clickSlider;
    this.levelSlider;

    //PROFILE
    this.username = "Player";
    this.plantName = plant.name;
    this.avatarColour = color(255, 255, 255); // Default avatar colour
    this.inputFeedback = null;
    this.editUsername;
    this.editPlantName;
    this.avatarColourPicker;

    //COLOUR
    this.backgroundColours = {
        Home: [112, 193, 222],
        Shoots: [176, 205, 108],
        Roots: [50, 50, 50],
        Journal: [200, 200, 240],
        Settings: [180, 187, 191],
        MapScreen: [112, 193, 222],
        Stats: [180, 180, 180]
    }; // Default background color
    this.glucoseColour = color(255, 221, 94, 100); // Default colour for glucose display
    this.glucoseColourPicker;
    this.waterColour = color(94, 231, 255, 100); // Default colour for water display
    this.waterColourPicker;
    this.uiColour = color(90, 160, 110); // Default colour for UI and accents
    this.dimmedUiColour = color(90, 160, 110, 100); // Dimmed colour for UI not affordable
    this.uiColourPicker;

    //SETTINGS SCREEN
    this.settingScreen = "Profile";

    //BUTTONS
    this.audioButton;
    this.profileButton;
    this.colourButton;
    this.colourResetButton;

    //TUTORIAL
    this.tutorial = new Tutorial();
    this.startTutorial;
    }

    // --- AUDIO ---
    setMusicVolume(volume) {
        // Restrict volume to a value between 0 and 1
        this.audioVolume = constrain(volume, 0, 1);
        // Apply the volume to the music
        this.bgmVolume = this.audioVolume;
    }
    setClickVolume(volume) {
        // Restrict volume to a value between 0 and 1
        this.audioVolume = constrain(volume, 0, 1);
        // Apply the volume to the click sound effect
        this.clickVolume = this.audioVolume;
    }
    setLevelVolume(volume) {
        // Restrict volume to a value between 0 and 1
        this.audioVolume = constrain(volume, 0, 1);
        // Apply the volume to the level up sound effect
        this.levelVolume = this.audioVolume;        
    }
    toggleMute() {
        this.muted = !this.muted;
    }
    updateVolumes() {
        if (this.muted) {
            bgm.setVolume(0);
            clickSfx.setVolume(0);
            levelUpSfx.setVolume(0);
            return;
        }
        else {
            bgm.setVolume(this.bgmVolume);
            clickSfx.setVolume(this.clickVolume);
            levelUpSfx.setVolume(this.levelVolume);
            return;
        }
    }


    // --- PROFILE ---
    changeUsername(newName) {
        // Remove unnecessary spaces.
        newName = newName.trim();

        // Only accept a username within the length limit.
        this.lengthLimit = 6;
        if (newName.length >= 1 && newName.length <= this.lengthLimit) {
            this.username = newName;
            this.inputFeedback = "Username updated!";

            this.editUsername.editing = false;
        } 
        else {
            this.inputFeedback = "Username must contain 1-6 characters.";
        }
        print(inputFeedback);
    }
    changePlantName(newName) {
        // Remove unnecessary spaces.
        newName = newName.trim();

        // Only accept a username within the length limit.
        this.lengthLimit = 6;
        if (newName.length >= 1 && newName.length <= this.lengthLimit) {
            this.plantName = newName;
            plant.name = this.plantName;
            this.inputFeedback = "Plant name updated!";

            this.editPlantName.editing = false;
        } 
        else {
            this.inputFeedback = "Plant name must contain 1-6 characters.";
        }
        print(inputFeedback);
    }
    changeAvatarColour(colour) {
        colour.setAlpha(255); // Set the alpha value to 255 for full opacity
        this.avatarColour = colour;
    }


    // --- COLOUR ---
    changeGlucoseColour(colour) {
        colour.setAlpha(100); // Set the alpha value to 150 for transparency
        this.glucoseColour = colour;
    }
    changeWaterColour(colour) {
        colour.setAlpha(100); // Set the alpha value to 150 for transparency
        this.waterColour = colour;
    }
    changeUIColour(colour) {
        colour.setAlpha(255); // Set the alpha value to 255 for full opacity
        this.uiColour = colour;
    }


    buttons() {
        this.audioButton = new Button(90, 100, 60, 45, 10, "🎵");
        this.profileButton = new Button(165, 100, 60, 45, 10, "👤");
        this.colourButton = new Button(240, 100, 60, 45, 10, "🎨");
        this.colourResetButton = new Button(165, 420, 75, 45, 10, "🔄");
        this.muteButton = new Button(90, 465, 200, 45, 10, "Mute 🔇");
        this.startTutorial = new Button(90, 360, 275, 45, 10, "Start Tutorial")

        this.editUsername = new TextButton(165, 240, 200, 45, "Username", this.username);
        this.editPlantName = new TextButton(165, 300, 200, 45, "Plant Name", this.plantName);

        this.glucoseColourPicker = new ColourButton(165, 240, 75, 45, "Glucose Colour", this.glucoseColour);
        this.waterColourPicker = new ColourButton(165, 300, 75, 45, "Water Colour", this.waterColour);
        this.uiColourPicker = new ColourButton(165, 360, 75, 45, "UI Colour", this.uiColour);
        this.avatarColourPicker = new ColourButton(90, 300, 50, 45, "Avatar Colour", this.avatarColour);

        this.bgmSlider = new SliderButton(90, 240, 200, 60, "Music Volume", 0, 1, this.bgmVolume);
        this.clickSlider = new SliderButton(90, 315, 200, 60, "Click Volume", 0, 1, this.clickVolume);
        this.levelSlider = new SliderButton(90, 390, 200, 60, "Level Up Volume", 0, 1, this.levelVolume);
    }

    mouseClicked(mouseX, mouseY) {
        if (this.audioButton.isPressed(mouseX, mouseY)) { // Audio button
            this.settingScreen = "Audio";
            // change settings screen
            return;
        }
        if (this.profileButton.isPressed(mouseX, mouseY)) { // Profile button
            this.settingScreen = "Profile";
            // change settings screen
            return;
        }
        if (this.colourButton.isPressed(mouseX, mouseY)) { // Colour button
            this.settingScreen = "Colour";
            // change settings screen
            return;
        }
        if (this.colourResetButton.isPressed(mouseX, mouseY)) { // Colour reset button
            print("Resetting colours to default...");
            // Reset to default colour for glucose display
            this.glucoseColourPicker.changeColour(color(255, 221, 94, 100));
            // Reset to default colour for water display
            this.waterColourPicker.changeColour(color(94, 231, 255, 100)); 
            // Reset to default colour for UI and accents
            this.uiColourPicker.changeColour(color(90, 160, 110));
            // this.changeUIColour(this.uiColourPicker.getColour());
            return;
        }
        if (this.muteButton.isPressed(mouseX, mouseY)) { // Mute button
            this.toggleMute();
            return;
        }
        if (this.startTutorial.isPressed(mouseX, mouseY)) { // Start tutorial button
            this.tutorial.start();
        }
        if (this.editUsername.isPressed(mouseX, mouseY)) { // Edit Username button
            return;
        }
        if (this.editPlantName.isPressed(mouseX, mouseY)) { // Edit Plant Name button
            return;
        }
        this.tutorial.mouseClicked();
        return;
    }

    keyPressed(keyCode) {
        if (keyCode == 13) {
            this.newName = this.usernameInput.value();
            this.changeUsername(this.newName);
        }
    }


    // --- DRAWING AND HIDE FUNCTIONS ---
    draw() {

        this.audioButton.enable();
        this.audioButton.draw();
        this.profileButton.enable();
        this.profileButton.draw();
        this.colourButton.enable();
        this.colourButton.draw();

        if (this.settingScreen == "Audio") {
            this.drawAudio();
        }
        else if (this.settingScreen == "Profile") {
            this.drawProfile();
        }
        else if (this.settingScreen == "Colour") {
            this.drawColour();
        }

        if (this.settingScreen != "Audio") {
            // Hide the audio sliders when not in the Audio settings screen
            this.hideAudio();
        }
        if (this.settingScreen != "Profile") {
            // Hide the input field when not in the Profile settings screen
            this.hideProfile();
        }
        if (this.settingScreen != "Colour") {
            // Hide the colour picker when not in the Colour settings screen
            this.hideColour();
        }

    }
    hideDraw() {
        this.hideAudio();
        this.hideProfile();
        this.hideColour();

        this.audioButton.disable();
        this.profileButton.disable();
        this.colourButton.disable();
    }

    drawAudio() {
        let x = 90;
        let y = 200;

        fill(0);
        textAlign(LEFT, CENTER);
        textSize(40);
        text("🎵 Audio", x, y);

        // Mute button.
        this.muteButton.enable();
        this.muteButton.draw();

        // Music volume slider.
        this.bgmSlider.enable();
        this.bgmSlider.draw();
        this.setMusicVolume(this.bgmSlider.slider.value());

        // Click volume slider.
        this.clickSlider.enable();
        this.clickSlider.draw();
        this.setClickVolume(this.clickSlider.slider.value());

        // Level up volume slider.
        this.levelSlider.enable();
        this.levelSlider.draw();
        this.setLevelVolume(this.levelSlider.slider.value());
    }
    hideAudio() {
        // Hide the audio sliders when not in the Audio settings screen
        this.bgmSlider.disable();
        this.clickSlider.disable();
        this.levelSlider.disable();
        this.muteButton.disable();
    }

    drawProfile() {
        let x = 90;
        let y = 200;

        fill(0);
        textAlign(LEFT, CENTER);
        textSize(40);
        text("👤 Profile", x, y);

        // Avatar.
        fill(this.avatarColour);
        circle(x + 25, y + 60, 50);

        // Avatar colour picker.
        this.avatarColourPicker.enable();
        this.avatarColourPicker.draw();
        this.changeAvatarColour(this.avatarColourPicker.getColour());

        // Avatar initial.
        fill(0);
        textAlign(CENTER, CENTER);
        textSize(20);
        text(
            this.username.charAt(0).toUpperCase(),
            x + 25,
            y + 60
        );

        // Username.
        // Username editing button.
        this.editUsername.enable();
        this.editUsername.draw();

        // Plant name.
        // Plant name editing button.
        this.editPlantName.enable();
        this.editPlantName.draw();

        // Tutorial
        this.startTutorial.enable();
        this.startTutorial.draw();
    }
    hideProfile() {
        // Hide the input field when not in the Profile settings screen
        this.editUsername.disable();
        this.editPlantName.disable();
        this.avatarColourPicker.disable();
        this.startTutorial.disable();
    }

    drawColour() {
        let x = 90;
        let y = 200;

        // Colour settings title.
        fill(0);
        textAlign(LEFT, CENTER);
        textSize(40);
        text("🎨 Colour", x, y);

        // Colour reset button.
        this.colourResetButton.enable();
        this.colourResetButton.draw();

        // Glucose.
        // outer circle
        fill(this.glucoseColour, 75);
        circle(x + 25, y + 60, 50);
        // inner circle.
        fill(this.glucoseColour[0], this.glucoseColour[1], this.glucoseColour[2]);
        circle(x + 25, y + 60, 25);
        // Glucose colour picker.
        this.glucoseColourPicker.enable();
        this.glucoseColourPicker.draw();
        this.changeGlucoseColour(this.glucoseColourPicker.getColour());

        // Water.
        // outer circle
        fill(this.waterColour);
        circle(x + 25, y + 120, 50);
        // inner circle.
        fill(this.waterColour[0], this.waterColour[1], this.waterColour[2]);
        circle(x + 25, y + 120, 25);
        // Water colour picker.
        this.waterColourPicker.enable();
        this.waterColourPicker.draw();
        this.changeWaterColour(this.waterColourPicker.getColour());

        // UI.
        // only 1 circle
        fill(this.uiColour);
        circle(x + 25, y + 180, 50);
        // UI colour picker.
        this.uiColourPicker.enable();
        this.uiColourPicker.draw();
        this.changeUIColour(this.uiColourPicker.getColour());

    }
    hideColour() {
        // Hide the colour picker when not in the Colour settings screen
        this.glucoseColourPicker.disable();
        this.waterColourPicker.disable();
        this.uiColourPicker.disable();
    }


    // --- SAVE AND LOAD SETTINGS ---
    saveSettings() {
        const settingsData = {
            audio: {
                bgmVolume: this.bgmVolume,
                clickVolume: this.clickVolume,
                levelVolume: this.levelVolume,
                muted: this.muted
            },
            profile: {
                username: this.username,
                plantName: this.plantName,
                avatarColour: this.avatarColour
            },
            colour: {
                glucoseColour: this.glucoseColour,
                waterColour: this.waterColour,
                uiColour: this.uiColour
            }
        };
        localStorage.setItem("settings", JSON.stringify(settingsData));
    }
    loadSettings() {
        const savedSettings = localStorage.getItem("settings");
        if (savedSettings) {
            const settingsData = JSON.parse(savedSettings);
            // Load audio settings
            this.bgmVolume = settingsData.audio.bgmVolume;
            this.clickVolume = settingsData.audio.clickVolume;
            this.levelVolume = settingsData.audio.levelVolume;
            this.muted = settingsData.audio.muted;
            // Load profile settings
            this.username = settingsData.profile.username;
            this.plantName = settingsData.profile.plantName;
            this.avatarColour = color(...settingsData.profile.avatarColour.levels);
            this.avatarColourPicker.changeColour(this.avatarColour);
            // Load colour settings
            this.glucoseColour = color(...settingsData.colour.glucoseColour.levels);
            this.glucoseColourPicker.changeColour(this.glucoseColour);
            this.waterColour = color(...settingsData.colour.waterColour.levels);
            this.waterColourPicker.changeColour(this.waterColour); 
            this.uiColour = color(...settingsData.colour.uiColour.levels);
            this.uiColourPicker.changeColour(this.uiColour);

        }
    }
    resetSettings() {
        // Reset audio settings to default values
        this.bgmVolume = 0.1;
        this.clickVolume = 0.5;
        this.levelVolume = 0.3;
        this.muted = false;
        // Reset profile settings to default values
        this.username = "Player";
        this.plantName = "Plant";
        this.avatarColour = color(255, 255, 255);
        this.avatarColourPicker.changeColour(color(255, 255, 255));
        // Reset colour settings to default values
        this.glucoseColour = color(255, 221, 94, 100);
        this.glucoseColourPicker.changeColour(color(255, 221, 94, 100));
        this.waterColour = color(94, 231, 255, 100);
        this.waterColourPicker.changeColour(color(94, 231, 255, 100)); 
        this.uiColour = color(90, 160, 110);
        this.uiColourPicker.changeColour(color(90, 160, 110));

        localStorage.removeItem("settings"); // Remove the saved settings from local storage
    }
}