let x = 200;
let y = 200;
let diameter = 100;

let velocityY = 0;
let gravity = 0.8;
let bounceStrength = -15;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(240);

  // Check if mouse is over the circle
  let d = dist(mouseX, mouseY, x, y);

  if (d < diameter / 2 && y >= 200) {
    velocityY = bounceStrength;
  }

  // Apply gravity
  velocityY += gravity;
  y += velocityY;

  // Keep circle from falling below original position
  if (y > 200) {
    y = 200;
    velocityY = 0;
  }

  // Draw circle
  fill(100, 150, 255);
  noStroke();
  ellipse(x, y, diameter);
}