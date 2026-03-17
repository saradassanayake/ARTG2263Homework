/*
 * Prototyping with Code
 * Sara Dassanayake
 * dassanayake.s@northeastern.edu
 * Assignment[5] Screensaver
 * Piece: Night Sky and Valley
 */

var twinkleMin = 20;  
var twinkleMax = 120; 
var stars = [];

function setup() {
  createCanvas(windowWidth, windowHeight);

// Designed in Figma: https://www.figma.com/design/RCN7cJviTIml1lEs8HhwOm/Prototyping-with-Code-Vectors?node-id=0-1&t=sONkv9WqdvSlLa5J-1
  
  
  var positions = [
    [0.832, 0.138], [0.644, 0.067], [0.647, 0.279], [0.955, 0.167],
    [0.690, 0.167], [0.464, 0.263], [0.583, 0.503], [0.299, 0.375],
    [0.108, 0.463], [0.143, 0.188], [0.030, 0.145], [0.108, 0.050],
    [0.299, 0.117], [0.122, 0.508], [0.558, 0.321], [0.235, 0.067],
    [0.425, 0.101], [0.391, 0.533], [0.675, 0.313], [0.906, 0.067],
    [0.555, 0.171], [0.501, 0.455]
  ];

  for (var [xf, yf] of positions) {
    stars.push({
      x:       xf,
      y:       yf,
      visible: true,
      timer:   floor(random(twinkleMin, twinkleMax)) 
    });
  }
}

function draw() {
  drawSky();
  drawMoon();
  drawValley();
  drawstars();
}

function drawSky() {
  for (var y = 0; y < height; y++) {
    var t = y / height;
    stroke(24 + 57*t, 23 + 64*t, 65 + 57*t);
    line(0, y, width, y);
  }
  noStroke();
}

function drawMoon() {
  var moonX = width  * 0.897;
  var moonY = height * 0.628;
  var r  = width  * 0.158;
  noStroke();
  fill(255, 255, 255, 33);  circle(moonX, moonY, r * 3.10);  
  fill(255, 255, 255, 33);  circle(moonX, moonY, r * 2.76); 
  fill(255, 255, 255, 33);  circle(moonX, moonY, r * 2.30); 
  fill(255);                circle(moonX, moonY, r * 2); 
}

function drawValley() {
  fill('#313457');
  drawHill([
    [-0.03,0.59],[0.06,0.62],[0.10,0.62],[0.15,0.65],[0.40,0.65],
    [0.47,0.64],[0.53,0.60],[0.64,0.64],[0.68,0.65],[0.83,0.61],
    [0.90,0.66],[0.93,0.64],[0.97,0.66],[1.01,0.63]
  ]);

  fill('#1D1B31');
  drawHill([
    [0.00,0.640],[0.056,0.631],[0.068,0.640],[0.122,0.675],[0.171,0.661],
    [0.224,0.631],[0.268,0.675],[0.308,0.708],[0.394,0.683],[0.433,0.651],
    [0.495,0.697],[0.516,0.697],[0.553,0.661],[0.686,0.697],[0.719,0.661],
    [0.772,0.697],[0.833,0.697],[0.866,0.719],[0.926,0.683],[1.007,0.697]
  ]);

  fill('#161526');
  drawHill([
    [-0.02,0.72],[0.04,0.71],[0.11,0.73],[0.20,0.75],[0.25,0.73],
    [0.36,0.76],[0.41,0.71],[0.49,0.71],[0.55,0.75],[0.62,0.75],
    [0.70,0.72],[0.77,0.77],[0.86,0.75],[0.92,0.77],[0.98,0.78],[1.04,0.74]
  ]);

  fill('#000000');
  drawHill([
    [-0.05,0.85],[0.07,0.80],[0.15,0.83],[0.20,0.83],[0.24,0.84],
    [0.29,0.82],[0.36,0.79],[0.42,0.80],[0.50,0.85],[0.55,0.83],
    [0.63,0.82],[0.70,0.83],[0.85,0.78],[0.91,0.81],[0.97,0.81],[1.10,0.83]
  ]);
}

function drawHill(pts) {
  beginShape();
  curveVertex(pts[0][0]*width, pts[0][1]*height);
  for (var p of pts) curveVertex(p[0]*width, p[1]*height);
  curveVertex(pts[pts.length-1][0]*width, pts[pts.length-1][1]*height);
  vertex(width*1.1,  height*1.1);
  vertex(width*-0.1, height*1.1);
  endShape(CLOSE);
}

function drawstars() {
  noStroke();
  for (var d of stars) {
    d.timer--;
    if (d.timer <= 0) {
      d.visible = !d.visible; //stars not visible/ twinkle off
      d.timer = floor(random(twinkleMin, twinkleMax));
    }
    if (d.visible) {
      fill(255);
      circle(d.x * width, d.y * height, width * 0.003);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}