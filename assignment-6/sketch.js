/*
  ARTG 2262
  Sara Dassanayake
  dassanayake.s@northeastern.edu
  Assignment[6]
  Instructions:
  -Click with your left mouse and drag to draw
  -To alternate colors, press R for red, g for green, b for blue, and k for black
  -Press S to save the canvas as a PNG file to your files
*/


let newStroke = [0, 0, 0, 180]; //default stroke color

function setup() {
  createCanvas(600, 600);
  background(255);
  textFont('Comic Sans');
}

function draw() {
  fill(0);
  noStroke();
  textAlign(CENTER);
  textSize(12);
  text("R: Red  G: Green  B: Blue  K: Black", width / 2, 20);
  if (mouseIsPressed) {
    if (mouseButton == LEFT) {
      let d = dist(pmouseX, pmouseY, mouseX, mouseY);
      strokeWeight(0.2 * d);
      stroke(newStroke);
      line(pmouseX, pmouseY, mouseX, mouseY)
    }
  }
}

function keyPressed() {
  if (key == 'R' || key == 'r') {
    newStroke = [220, 50, 50, 180];
  } else if (key == 'G' || key == 'g') {
    newStroke = [50, 180, 80, 180];
  } else if (key == 'B' || key == 'b') {
    newStroke = [50, 100, 220, 180];
  } else if (key == 'K' || key == 'k') {
    newStroke = [0, 0, 0, 180];
  } else if (key == 'S' || key == 's') {
    saveCanvas('sketch.png');
  }
}