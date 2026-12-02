// DOM ref
const canvas = document.querySelector('#main-canvas');

// User's settings
const updateTime = 1000;
let cellSize = 20;
let x = 0;
let y = 0;

// Init
let cells = [
    {x: 5, y: 5},
    {x: 6, y: 5},
    {x: 7, y: 5},
    {x: 6, y: 6},
    {x: 7, y: 6},
    {x: 8, y: 6}
];

// EventListeners
canvas.addEventListener('wheel', (event) => {
    cellSize -= Math.max(3, 0.001 * event.deltaY);
});

// Utilitaire
function isAlife(x, y) {
    return cells.some(cell => cell.x == x && cell.y == y);
}

function getNeightbors(x, y) {
    return [
        {x: x - 1, y: y - 1},
        {x: x, y: y - 1},
        {x: x + 1, y: y - 1},
        {x: x - 1, y: y},
        {x: x + 1, y: y},
        {x: x - 1, y: y + 1},
        {x: x, y: y + 1},
        {x: x + 1, y: y + 1}
    ];
}

function getAlifeNeighborsCount(x, y) {
    let alifeNeighbors = 0;
    getNeightbors(x, y).forEach(neighbor => {
        if (isAlife(neighbor.x, neighbor.y)) {
            alifeNeighbors++;
        }
    });
    return alifeNeighbors;
}

// Draw
function draw(ctx, cellSize = 20, x = 0, y = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    for (let i = 0; i < canvas.width / cellSize; i++) {
        for (let j = 0; j < canvas.height / cellSize; j++) {
            ctx.fillStyle = isAlife(i, j) ? 'white' : 'black';
            ctx.fillRect(i * cellSize, j * cellSize, cellSize, cellSize)
        }
    }
}

// Update
function update(cells) {
    newCells = [...cells];

    // Règle 1: Une cellule dont le nombre de voisins n'est ni 2 ni 3 meurt.
    cells.forEach(cell => {
        const alifeNeighbors = getAlifeNeighborsCount(cell.x, cell.y);
        if (alifeNeighbors !== 2 && alifeNeighbors !== 3) {
            newCells = newCells.filter(c => c !== cell);
        }
    });

    // Règle 2: Une cellule morte avec exactement 3 voisins vivants le devient.
    let potentialNewCells = [];
    cells.forEach(cell => {
        potentialNewCells = potentialNewCells.concat(getNeightbors(cell.x, cell.y));
    })
    potentialNewCells.forEach(cell => {
        if (getAlifeNeighborsCount(cell.x, cell.y) === 3) {
            newCells.push(cell);
        }
    });

    cells = newCells;

}

// Main loop
setInterval(() => {
    update(cells)
    draw(canvas.getContext('2d'), cellSize, x, y);
}, updateTime);