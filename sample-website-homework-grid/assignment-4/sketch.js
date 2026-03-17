/**

Sara Dassanayake
dassanayake.s@northeastern.edu
Course: ARTG2262
Lab 3 "Closure"
Assignment [4] - Hacker Level
Assignment Title: "Piet Mondrian Randomizer"

*/

/**

Brief assignment note: I loosely based this assignment on one of the first coding assignments I did during my freshman year at NU, where we were tasked with designing a mondrian generator in Kotlin. For this assignment, I adjusted a lot of components aside from converting between Kotlin and JS, such as the size, shapes, and constraints. The canvas (1024x1024) or "grid" is divided into four squares, which each contain 4 "subSqaures". Mondrian's paintings either consist of a small square, a large suqare (4 squares big) or a rectangle (2 squares long). I had to implement logic for the randomized placement of the shapes so that each time the program is run, a different mondrian placement is generated.

*/

var screenSize = 1024;
var gridSize = 8;  // 8x8 = 64 squares
var squareSize = screenSize / gridSize;  // 128px per subSquare
var outlineWidth = 8;

//  hue palette
var redHue = [243, 15, 18];
var yellowHue = [247, 237, 3];
var blueHue = [15, 67, 157];
var blackStatic = [0, 0, 0];
var whiteStatic = [255, 255, 255];

var filledSquare;      
var squaresAndRects;   
function setup() {
  createCanvas(screenSize, screenSize);
  createNewPainting();
}

function createNewPainting() {
  filledSquare = []; //empty list
  for (var y = 0; y < gridSize; y++) {
    filledSquare[y] = []; // if not filled --> add
    for (var x = 0; x < gridSize; x++) {
      filledSquare[y][x] = false; // sub-square is "false" if it is not filled --> determines if there is space to place another shape, rect or square
      
    }
  }
  squaresAndRects = [];
  
  var subSquareList = [];
  for (var y = 0; y < gridSize; y++) {
    for (var x = 0; x < gridSize; x++) {
      subSquareList.push({ x: x, y: y });
    }
  }
  shuffle(subSquareList, true);
  
  for (var i = 0; i < subSquareList.length; i++) {
    var subSquare = subSquareList[i];
    if (!filledSquare[subSquare.y][subSquare.x]) { //if not filled, add shape
      makeShape(subSquare.x, subSquare.y);
    }
  }
}

function makeShape(x, y) {
  var possibleShapes = [];
  var possiblerandomChoices = [];
  
  possibleShapes.push('1x1');
  possiblerandomChoices.push(4);
  
  if (canCreateShape(x, y, 2, 1)) {
    possibleShapes.push('2x1');
    possiblerandomChoices.push(2);
  }
  
  if (canCreateShape(x, y, 1, 2)) {
    possibleShapes.push('1x2');
    possiblerandomChoices.push(2);
  }
  
  if (canCreateShape(x, y, 2, 2)) {
    possibleShapes.push('2x2');
    possiblerandomChoices.push(1.5);
  }
  
  var shapeType = mondrianRandomizer(possibleShapes, possiblerandomChoices);
  var colorOptions = [whiteStatic, redHue, yellowHue, blueHue, blackStatic];
  var colorrandomChoices = [6, 1.5, 1.2, 1.2, 0.3];
  var shapeColor = mondrianRandomizer(colorOptions, colorrandomChoices);
  
  marksubSquares(x, y, shapeType);

  //pushes into the list of shapes "squaresAndRects"
  squaresAndRects.push({
    x: x,
    y: y,
    shapeType: shapeType,
    color: shapeColor
  });
}

// determines if there is "room"
function canCreateShape(x, y, w, h) {
  if (x + w > gridSize || y + h > gridSize) {
    return false;
  }
  for (var dy = 0; dy < h; dy++) {
    for (var dx = 0; dx < w; dx++) {
      if (filledSquare[y + dy][x + dx]) {
        return false;
      }
    }
  }
  return true;
}

function marksubSquares(x, y, shapeType) {
  var subSquareDimension = getShapeDimensions(shapeType);
  for (var dy = 0; dy < subSquareDimension.h; dy++) {
    for (var dx = 0; dx < subSquareDimension.w; dx++) {
      filledSquare[y + dy][x + dx] = true;
    }
  }
}

//defines shape types
function getShapeDimensions(shapeType) {
  if (shapeType === '1x1') return { w: 1, h: 1 };
  if (shapeType === '2x1') return { w: 2, h: 1 };
  if (shapeType === '1x2') return { w: 1, h: 2 };
  if (shapeType === '2x2') return { w: 2, h: 2 };
  return { w: 1, h: 1 };
}

function mondrianRandomizer(options, randomChoices) {
  var randomNum = 0;
  for (var i = 0; i < randomChoices.length; i++) {
    randomNum += randomChoices[i];
  }
  
  var r = random(randomNum);
  var totalRandom = 0;
  
  //iterates through to determine selection
  for (var i = 0; i < options.length; i++) {
    totalRandom += randomChoices[i];
    if (r <= totalRandom) {
      return options[i];
    }
  }
  return options[options.length - 1];
}

function draw() {
  background(255);
    for (var i = 0; i < squaresAndRects.length; i++) {
    var s = squaresAndRects[i]; //  square
    var px = s.x * squareSize; // position x
    var py = s.y * squareSize; // position y
      
    var subSquareDimension = getShapeDimensions(s.shapeType); //dimensions : rect, small square, big square 
      
    var w = subSquareDimension.w * squareSize; //dimension w
    var h = subSquareDimension.h * squareSize; //dimension h
    
    fill(s.color[0], s.color[1], s.color[2]);
    
    stroke(0);
    strokeWeight(outlineWidth);
    
    rect(px, py, w, h);
  }


}

// saves image
function keyPressed() {

  if (key == 'S' || key == 's') {
    saveCanvas("assignment[4]_pattern_dassanayake_sara");
    
  }
}
