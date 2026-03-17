// Assignment[2] - Sara Dassanayake

function setup(){
  var name = prompt("Hello, what is your name?");


alert("Welcome " + name + ", it's a pleasure to greet you!");

  
// Prompts age and estimates year of birth based on the current year 2026
var age = prompt("May I ask how old you are?");
var yearBornMax = 2026 - age;
var yearBornMin = 2025 - age;

alert("In that case, you must have been born around " + yearBornMin + " - " + yearBornMax + ", right? 😊");

var tempF = prompt("What's the current temperature in °F?");

// Calculates °F -> °C Conversion
var tempC = (tempF - 32) / 1.8;

alert("Well, " + tempF + " °F would be " + tempC + " in °C!🌡");

var integerVal1 = parseInt(prompt("Please enter an integer value:"));
var integerVal2 = parseInt(prompt("Please enter a second integer value:"));

alert("Let me show you what I can do with the numbers " + integerVal1 + " and " + integerVal2 + ":")

//Math Section with two integers

//Presets: --------------------------------------------

var add1 = (integerVal1 + integerVal2);
var sub = integerVal1 - integerVal2;
var mul = integerVal1 * integerVal2;
var div = integerVal1 / integerVal2;
var mod = integerVal1 % integerVal2; 


// ----------------------------------------------------


alert(integerVal1 + " + " + integerVal2 + " = " + add1);
alert(integerVal1 + " - " + integerVal2 + " = " + sub);
alert(integerVal1 + " * " + integerVal2 + " = " + mul);
alert(integerVal1 + " / " + integerVal2 + " = " + div);
alert(integerVal1 + " % " + integerVal2 + " = " + mod);

let max1 = 0
let min1 = 0

if (integerVal1 > integerVal2){
  min1 = integerVal1;
  max1 = integerVal2;
} else {
  max1 = integerVal1;
  min1 = integerVal2;
}

alert("The max of " + integerVal1 + " & " + integerVal2 + " is " + max1);
alert("The min of " + integerVal1 + " & " + integerVal2 + " is " + min1);


// Decimal/Float Section and Math:


var decimalNumber = parseFloat(prompt("Please enter a value with a decimal part:"));

alert("Let me show you what I can do with the number " + decimalNumber + ":");

var negDecNumber = decimalNumber * -1;

alert("The negative of " + decimalNumber + " is " + negDecNumber);

var sineOfDecNum = Math.sin(decimalNumber);

alert("The sine of " + decimalNumber + " radians is " + sineOfDecNum.toExponential());

var cosineOfDecNum = Math.cos(decimalNumber);

alert("The cosine of " + decimalNumber + " radians is " + cosineOfDecNum);

var powerOfTen = Math.pow(decimalNumber, 10);

alert(decimalNumber + "^10 = " + powerOfTen);

var sqrtDecNum = Math.sqrt(decimalNumber);

alert("Square root of " + decimalNumber + " = " + sqrtDecNum);

var roundedNum = Math.round(decimalNumber);

alert("Rounded " + decimalNumber + " = " + roundedNum);

let roundTo = parseInt(prompt("How many decimals to round to?"));

var roundedDec = round(decimalNumber, roundTo);

alert(decimalNumber + " rounded to " + roundTo + " decimals = " + roundedDec);

alert("Floor of " + decimalNumber + " = " + Math.floor(decimalNumber));

alert("Ceiling of " + decimalNumber + " = " + Math.ceil(decimalNumber));

alert("Absolute value of " + decimalNumber + " = " + Math.abs(decimalNumber));

// "Guess the Number!"  (Custom Code Section) ---------------------
  
var secretNum = floor(random(1, 101));
var minSecret = secretNum - 7;
var maxSecret = secretNum + 7;
  
var userGuesses = parseInt(prompt("🕹️ Think you're good at guessing? Let's play a game! I'm thinking of a number between " + minSecret + " and " + maxSecret + ". How many tries will it take to guess it?"));
  
if(userGuesses <= 4 ){
  alert("WOAH! Think it will only take " + userGuesses + "? Alrighty then...let's test your luck!");
} else if (userGuesses > 4 && userGuesses <= 10){
  alert("Okay okay...playing it safe I see! " + userGuesses + " is a wise estimate. Alrighty then...let's test your luck!");
}

var winStatus = false;
  
  
  for(var i = 1; i <= userGuesses; i++){
    
    var inputedGuess = parseInt(prompt("Guess #" + i + ": I'm thinking of a number between " + minSecret + " and " + maxSecret + "....Enter your guess below:"));
    
    if(inputedGuess == secretNum ){
    alert("Wowza! You really are a genius, " + name + "! You're correct, the number I was thinking of was " + secretNum + "!");
      winStatus = true;
      break;
  } else if (inputedGuess > secretNum){
    alert("Good try! It's a little smaller though...");
  } else if (inputedGuess < secretNum){
    alert("Nice try! Think BIGGER!");
  }
}
  
  if(!winStatus) {
    alert("Uh oh! Looks like you ran out of guesses! The number I was thinking of was " + secretNum + ". It was fun playing with you!");
  }

}







