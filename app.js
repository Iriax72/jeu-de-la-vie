// DOM ref
const canvas = document.querySelector('#main-canvas');
const stop_btn = document.querySelector('#stop-btn');

// User's settings
const updateTime = 1000;
let cellSize = 20;
let x = 0;
let y = 0;

// Init
const mouse = {
    x: 0,
    y: 0,
    clicked: false,
    wheel: 0
};
let lastMouseX = null;
let lastMouseY = null;
const wheelTimeout = 100;
let t = 0;
const cells = [
    {x: 0, y: 3},
    {x: 1, y: 3},
    {x: 2, y: 2}
];
let go_on = true;

// EventListeners
stop_btn.addEventListener('click', () => {
    go_on = false;
});

canvas.addEventListener('mousemove', (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
});
canvas.addEventListener('pointerdown', () => {
    mouse.clicked = true;
});
canvas.addEventListener('pointerup', () => {
    mouse.clicked = false;
});
canvas.addEventListener('wheel', (event) => {
    clearTimeout(timeout);
    const timeout = setTimeout(() => {
        mouse.wheel = 0;
    }, wheelTimeout);

    mouse.wheel = event.deltaY;
})

// Utilitaire
function isAlife(x, y) {
    cells.forEach(cell => {
        if (cell.x == x && cell.y == y) {
            return true;
        }
    });
    return false;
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
while (go_on) {
    t += 1; // ajouter deltaTime plutot
    if (t > updateTime) {
        t = 0;
        update(cells)
        draw(canvas.getContext('2d'), cells)
    }

    
    if (mouse.clicked && lastMouseX !== null && lastMouseY !== null) {
            x += mouse.x - lastMouseX;
            y += mouse.y - lastMouseY;
    }
    lastMouseX = mouse.x;
    lastMouseY = mouse.y

    cellSize -= 0.001 * mouse.wheel;
}