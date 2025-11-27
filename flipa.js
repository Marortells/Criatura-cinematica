// ------------------------------
// VARIABLES
// ------------------------------
let x, y;
let vx, vy;
let mida = 1;

// Paleta
let paleta;
let colorCos;

// Criatura dimensions
let criaturaW = 60;
let criaturaH = 90;

// Planetes
let planetes = [];
let nPlanetes = 5;

// Estrelles de fons
let estrelles = [];
let nEstrelles = 200;

// ------------------------------
// SETUP
// ------------------------------
function setup() {
  createCanvas(windowWidth, windowHeight);
  frameRate(60);

  // Posició astronauta
  x = width / 2;
  y = height / 2;
  vx = 2;
  vy = 1.5;

  // Paleta de colors
  paleta = [
    color(220, 240, 255),
    color(120, 180, 255),
    color(255, 150, 200),
    color(180, 90, 255)
  ];
  colorCos = paleta[0];

  // Planetes aleatoris
  for (let i = 0; i < nPlanetes; i++) {
    planetes.push({
      x: random(width * 0.2, width * 0.9),
      y: random(height * 0.2, height * 0.8),
      r: random(40, 80),
      color: color(random(50, 255), random(50, 255), random(50, 255))
    });
  }

  // Estrelles
  for (let i = 0; i < nEstrelles; i++) {
    estrelles.push({
      x: random(width),
      y: random(height),
      r: random(1, 3),
      speed: random(0.2, 1)
    });
  }
}

// ------------------------------
// DRAW
// ------------------------------
function draw() {
  background(0, 15); // fons negre amb traça

  // ------------------------------
  // ESTRELLES
  // ------------------------------
  fill(255);
  noStroke();
  for (let s of estrelles) {
    ellipse(s.x, s.y, s.r);
    s.y += s.speed;
    if (s.y > height) s.y = 0;
  }

  // ------------------------------
  // PLANETES
  // ------------------------------
  noStroke();
  for (let p of planetes) {
    fill(p.color);
    ellipse(p.x, p.y, p.r * 2);
  }

  // ------------------------------
  // MOVIMENT ASTRONAUTA
  // ------------------------------
  x += vx;
  y += vy;

  // ------------------------------
  // COL·LISIÓ AMB BORDES
  // ------------------------------
  if (x < criaturaW/2 || x > width - criaturaW/2) {
    vx *= -1;
    mutar();
  }
  if (y < criaturaH/2 || y > height - criaturaH/2) {
    vy *= -1;
    mutar();
  }

  // ------------------------------
  // COL·LISIÓ AMB PLANETES
  // ------------------------------
  for (let p of planetes) {
    let d = dist(x, y, p.x, p.y);
    if (d < p.r + criaturaW*0.3) {
      vx *= -1;
      vy *= -1;
      mutar();
    }
  }

  // ------------------------------
  // DIBUIXAR L’ASTRONAUTA
  // ------------------------------
  push();
  translate(x, y);
  scale(mida);

  // Cos
  fill(colorCos);
  rectMode(CENTER);
  rect(0, 20, 35, 55, 10);

  // Jetpacks
  fill(paleta[1]);
  rect(-18, 22, 12, 35, 5);
  rect(18, 22, 12, 35, 5);

  // Casc
  fill(paleta[0]);
  ellipse(0, -20, 55, 55);

  // Visera
  fill(0, 0, 40, 180);
  ellipse(0, -20, 30, 25);

  // Detall del casc
  fill(paleta[2]);
  rect(0, 5, 10, 8, 3);

  pop();

  // ------------------------------
  // TÍTOL
  // ------------------------------
  fill(255);
  textSize(18);
  textAlign(LEFT, TOP);
  text("Astronauta Espacial – P5.js", 10, 10);
}

// ------------------------------
// FUNCIÓ MUTAR
// ------------------------------
function mutar() {
  colorCos = random(paleta);
  mida = random(0.8, 1.4);
}

// ------------------------------
// CANVAS AJUSTABLE A FINESTRA
// ------------------------------
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}