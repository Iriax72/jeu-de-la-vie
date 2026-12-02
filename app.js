// DOM ref
const canvas = document.querySelector('#main-canvas');

// User's settings
const updateTime = 1000;
let cellSize = 20;
let x = 0;
let y = 0;

// Init
const cells = [
    {x: 0, y: 3},
    {x: 1, y: 3},
    {x: 2, y: 2}
];

// EventListeners
canvas.addEventListener('wheel', (event) => {
    cellSize -= 0.001 * event.deltaY;
});

// Utilitaire
function isAlife(x, y) {
    return cells.some(cell => cell.x == x && cell.y == y);
}

// Draw
function draw(ctx, cellSize = 20, x = 0, y = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    for (let i = 0; i < window.innerWidth / cellSize; i++) {
        for (let j = 0; j < window.innerHeight / cellSize; j++) {
            ctx.fillStyle = isAlife(i, j) ? 'white' : 'black';
            ctx.fillRect(i * cellSize, j * cellSize, cellSize, cellSize)
        }
    }
}

// Update
function update(cells) {

}

// Main loop
setInterval(() => {
    update(cells)
    draw(canvas.getContext('2d'), cellSize, x, y);
}, updateTime);