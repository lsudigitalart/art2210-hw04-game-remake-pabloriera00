let blockY = 0;
let blockX;
let health;
let once = true;


function setup() {
  createCanvas(400, 400);
  health = 5;
}

function draw() {
               if (health <= 0) {
            // end game logic
            background(0);
                text("game over", 10, 145);
                text("refresh to play again", 10, 165);
                noLoop(); // stop the draw loop
                //show the timer on the time of death
                fill(255);
                textSize(16);
                let seconds = floor(frameCount / 60);
                text("Time: " + seconds, width - 100, 30);

        }else {
  background(0);
  

    //sliding sqaure at bottom of screen linked to mouseX
    fill(0, 0, 255);
    let squareX = constrain(mouseX, 0, width - 50);
    rect(squareX, height - 30, 30, 30);

  

  // randomized falling blocks from top of screen that multiply as time goes on
    if (blockY === 0) {
        blockX = random(0, width - 15);
    }
    fill(255, 0, 0);
     blockY+=5;
    rect(blockX, blockY, 15, 15);
    

console.log(health);
    // reset block to top when it reaches bottom
    if (blockY > height) {
        blockY = 0;
        blockX = random(0, width - 15);
            once = true;

    }

    //blocks deal 1 point of damge if they touch blue square
    if (blockY + 15 > height - 30 && blockX + 15 >= squareX && blockX <= squareX + 30 && once) {
        // reduce health by 1 point
        once = false;
        health--;
        // once = true;
        // if run out of lives end game
 
    }

    // health bar with 5 points of health at the top left corner lowers 1 point when blue square is touched by red ones
    fill(0, 255, 0);
    rect(10, 10, 100, 20);
    fill(255);
    textSize(16);
    text("Health: " + health, 10, 45);
    //timer at the top right of the screen counts up in seconds
    fill(255);
    textSize(16);
    let seconds = floor(frameCount / 60);
    text("Time: " + seconds, width - 100, 30);
    


// more red blocks startfalling down as time passes
    if (seconds > 10) {
        blockY+=2; // increase falling speed
    }
    if (seconds > 20) {
        blockY+=3; // increase falling speed
    }



}
}