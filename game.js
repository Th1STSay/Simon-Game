let buttonColours = ["red", "blue", "green", "yellow"];

let gamePattern = [];

userClickedPattern = [];

function nextSequence() {
    userClickedPattern = [];

  const randomNumber = Math.floor(Math.random() * 4);

  const randomChosenColour = buttonColours[randomNumber];

  console.log(randomChosenColour);

  animateButton(randomChosenColour);
  gamePattern.push(randomChosenColour);
  level++;

  $("h1").text("Level " + level);
}

function animateButton(colour) {
  $("#" + colour)
    .fadeIn(100)
    .fadeOut(100)
    .fadeIn(100);

  makeSound(colour);
}

function makeSound(colour) {
  switch (colour) {
    case "red":
      var red = new Audio("sounds/red.mp3");
      red.play();
      break;
    case "blue":
      var blue = new Audio("sounds/blue.mp3");
      blue.play();
      break;
    case "green":
      var green = new Audio("sounds/green.mp3");
      green.play();
      break;
    case "yellow":
      var yellow = new Audio("sounds/yellow.mp3");
      yellow.play();
      break;
    default:
      var wrong = new Audio("sounds/wrong.mp3");
      wrong.play();
  }
}

$(".btn").click(function handler() {
  var userChosenColour = $(this).attr("id");
  console.log(userChosenColour);

  userClickedPattern.push(userChosenColour);
  console.log(userClickedPattern);

  makeSound(userChosenColour);
  animatePress(userChosenColour);

  checkAnswer(userClickedPattern.length - 1);
});

function playSound(name) {
  const audio = new Audio("sounds/" + name + ".mp3");
  audio.play().catch(()=>{});
}

function animatePress(currentColour) {
  const chosenButton = $("#" + currentColour);
  chosenButton.addClass("pressed");
  setTimeout(function () {
    chosenButton.removeClass("pressed");
  }, 100);
}

var level = 0;

$(document).keypress(function() {
    $("h1").text("Level " + level);
    nextSequence();
    
});

function checkAnswer(currentLevel) {
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
      console.log("success");
      if (userClickedPattern.length === gamePattern.length) {
        setTimeout(function () {
          nextSequence();
        }, 1000);
      }
    } else {
      console.log("wrong");
      playSound("wrong");
      $("body").addClass("game-over");
      setTimeout(function () {
        $("body").removeClass("game-over");
      }, 200);
      $("#level-title").text("Game Over, Press Any Key to Restart");
      startOver();
    }
}

function startOver() {
    level = 0;
    gamePattern = [];
    userClickedPattern = [];
}