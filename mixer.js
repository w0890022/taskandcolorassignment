/*----------------------------------------------------------------------------------------------
*Name: Samantha Toye
*Student ID: 0890022
*Assignment: Question 2: Color Mixer
*Date Last Modified: 06/24/2026
* ---------------------------------------------------------------------------------------------*/
// getting the elements from the html range sliders, output elements, preview, hex, hex text, appy and random button, history list
const redSlider = document.getElementById('redSlider');
const redOut = document.getElementById('redOut');
const greenSlider = document.getElementById('greenSlider');
const greenOut = document.getElementById('greenOut');
const blueSlider = document.getElementById('blueSlider');
const blueOut = document.getElementById('blueOut');

const preview = document.getElementById('preview');
const hexDisplay = document.getElementById('hexDisplay');
const hexInput = document.getElementById('hexInput');
const applyHexBtn = document.getElementById('applyHexBtn');
const randomBtn = document.getElementById('randomBtn');
const history = document.getElementById('history');

//global tracker
let recentHistory = []; //holds an array of color string
let isLocked = false; //lock button toggle
let onboarding = false; //one time onboarding message

//create lock toggle button in js changes
const lockBtn = document.createElement('button');
lockBtn.id = 'lockToggleBtn';
lockBtn.textContent = 'Lock Sliders';
lockBtn.style.marginLeft = '10px';
randomBtn.parentNode.appendChild(lockBtn); //append

//convert hex code function for sliders 
function rgbToHex(r, g, b) {
    const toHex = val => parseInt(val).toString(16).padStart(2, '0').toUpperCase();
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
//update matching sliders to hex
function updateDisplay() { 
    const r = redSlider.value;
    redOut.textContent = r;
    const g = greenSlider.value;
    greenOut.textContent = g;
    const b = blueSlider.value;
    blueOut.textContent = b;

    //convert hex code display
    const hexCode = rgbToHex(r, g, b);
    hexDisplay.textContent = hexCode;
    //update background preview
    preview.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}
//history with removeEventListener must be a named handler
function namedHandler() {
    updateDisplay();
}
function attachSlider() { //input sliders
    redSlider.addEventListener('input', namedHandler);
    greenSlider.addEventListener('input', namedHandler);
    blueSlider.addEventListener('input', namedHandler);
}
attachSlider(); //run on startup
//lock or unlock button 
lockBtn.addEventListener('click', function() {
    isLocked = !isLocked;
    if (isLocked) { //flip if true/false and change button to next action
        redSlider.removeEventListener('input', namedHandler);
        greenSlider.removeEventListener('input', namedHandler);
        blueSlider.removeEventListener('input', namedHandler);
        lockBtn.textContent = 'Unlock Sliders';
    } else { // add listeners back if unlocked and change button back
        redSlider.addEventListener('input', namedHandler);
        greenSlider.addEventListener('input', namedHandler);
        blueSlider.addEventListener('input', namedHandler);
        lockBtn.textContent = 'Lock Sliders';
    }
});
//update the sliders to new values and outputs
function applyColor(r, g, b) {//match sliders to the numbers
    redSlider.value = r;
    greenSlider.value = g;
    blueSlider.value = b;
updateDisplay(); //refresh background display
addHistorySwatch(rgbToHex(r, g, b)); //add color to history swatch
}
//add a random button click listener using addEventListener
randomBtn.addEventListener('click', function() {
    const redR = Math.floor(Math.random() * 256);
    const greenG = Math.floor(Math.random() * 256);
    const blueB = Math.floor(Math.random() * 256);
    applyColor(redR, greenG, blueB);
});
function sliderRelease() { //add a small swatch to show color
addHistorySwatch(rgbToHex(redSlider.value, greenSlider.value, blueSlider.value));
}
redSlider.addEventListener('change', sliderRelease);
greenSlider.addEventListener('change', sliderRelease);
blueSlider.addEventListener('change', sliderRelease);
//placeholder for history swatch log
function historyLog(hexCode) {
    console.log("Adding to history log: " + hexCode);
}
function applyUpdatedHex(hex) {
    const clearHex = hex.replace('#', ''); //remove leading hashtag if it starts with #
    const r = parseInt(clearHex.substring(0, 2), 16);
    const g = parseInt(clearHex.substring(2, 4), 16);
    const b = parseInt(clearHex.substring(4, 6), 16);
    //update the values to the sliders and sync 
    redSlider.value = r;
    greenSlider.value = g;
    blueSlider.value = b;
    updateDisplay();
}
function onboardingMessage() {
    alert("Color Mixer Alert: clicking previous colors will reapply instantly.");
}
function addHistorySwatch(hexCode) { //prevent recording same color
if (recentHistory[recentHistory.length - 1] === hexCode) return;
recentHistory.push(hexCode);//track the new code
if (recentHistory.length > 5) { //if the list exceeds 5 drop oldest color first
    recentHistory.shift();
}
history.innerHTML = ''; //clear out old list
recentHistory.forEach(function(color) {
const li = document.createElement('li');
li.style.backgroundColor = color;
li.title = `Click to reapply ${color}`;
li.addEventListener('click', function() {
    applyUpdatedHex(color);
});
li.addEventListener('click', onboardingMessage, { once: true });
history.appendChild(li);
});
}
//validate hex input
function validateHex() {
    const textInput = hexInput.value.trim(); 
    const clearHex = textInput.replace('#', ''); //strip the leading hashtag
    const isValid = /^[0-9A-Fa-f]{6}$/.test(clearHex); //regex match 6 hexadecimal characters
    if (isValid) {
        applyUpdatedHex(clearHex); //apply color changes
        addHistorySwatch(`#${clearHex.toUpperCase()}`); //log newly applied code
        hexInput.value = ''; //clear the input form
    }
}
applyHexBtn.addEventListener('click', function() { //trigger validation on button click
    validateHex();
});
hexInput.addEventListener('keydown', function(event) { // intercept enter key inside hex
    if (event.key === 'Enter') {
        event.preventDefault(); //stop default browser action with preventDefault
        validateHex();
    }
});