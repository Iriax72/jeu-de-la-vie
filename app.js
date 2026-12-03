// DOM ref
const canvas = document.querySelector('#main-canvas');
const gridCheckbox = document.querySelector('#grid');
const creationModeCheckbox = document.querySelector('#creation-mode');

// User's settings
const updateTime = 1000;
let cellSize = 20;

// Initial state
const startX = 0;
const startY = 0;
let mouseStartX = 0;
let mouseStartY = 0;
let x = startX;
let y = startY;
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const cells = new Set([
    {x: 5, y: 5},
    {x: 6, y: 5},
    {x: 7, y: 5},
    {x: 6, y: 6},
    {x: 7, y: 6},
    {x: 8, y: 6}
]);

// EventListeners pour l'interface user
canvas.addEventListener('pointerdown', (event) => {
    mouseStartX = event.clientX;
    mouseStartY = event.clientY;
});
canvas.addEventListener('pointermove', (event) => {
    if (event.buttons === 1) {
        const mouseX = event.clientX;
        const mouseY = event.clientY;
        x = startX - mouseX + mouseStartX;
        y = startY - mouseY + mouseStartY;
    }
});
canvas.addEventListener('wheel', (event) => {
    cellSize -= 0.001 * event.deltaY;
    cellSize = Math.max(3, cellSize);
});

canvas.addEventListener('click', (event) => {
    if (!creationModeCheckbox.checked) {
        return;
    }
    if (event.buttons === 0) {
        cells.add({
            x: Math.floor((event.clientX + x) / cellSize),
            y: Math.floor((event.clientY + y) / cellSize)
        });
    } else if (event.buttons === 2) {
        cells.forEach(cell => {
            if (cell.x === Math.floor((event.clientX + x) / cellSize) && cell.y === Math.floor((event.clientY + y) / cellSize)) {
                cells.delete(cell);
            }
        });
    }
});
/*
inutiles
gridCheckbox.addEventListener('change', () => {
    grid = gridCheckbox.checked;
});
creationModeCheckbox.addEventListener('change', () => {
    creationMode = creationModeCheckbox.checked;
});
*/

// Utilitaire
function isAlife(x, y) {
    let ret = false;
    for (const cell of cells) {
        if (cell.x == x && cell.y == y) {
            ret = true;
            break;
        }
    }
    return ret;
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
    // clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'black';
    // draw cells
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    for (let i = x; i < x + canvas.width / cellSize; i++) {
        for (let j = y; j < y + canvas.height / cellSize; j++) {
            ctx.fillStyle = isAlife(i, j) ? 'white' : 'black';
            ctx.fillRect(i * cellSize, j * cellSize, cellSize, cellSize)
        }
    }
    // draw grid
    if (gridCheckbox.checked) {
        ctx.fillStyle = 'grey';
        for (let i = 0; i < canvas.width / cellSize; i++) {
            ctx.fillRect(i*cellSize, 0, 1, canvas.height);
        }
        for (let j = 0; j < canvas.height / cellSize; j++) {
            ctx.fillRect(0, j*cellSize, canvas.width, 1);
        }
    }
}

// Update
function update(cells) {
    const newCells = new Set();
    const deadCells = new Set();

    // Règle 1: Une cellule dont le nombre de voisins n'est ni 2 ni 3 meurt.
    cells.forEach(cell => {
        const alifeNeighbors = getAlifeNeighborsCount(cell.x, cell.y);
        if (alifeNeighbors !== 2 && alifeNeighbors !== 3) {
            deadCells.add(cell);
        }
    });

    // Règle 2: Une cellule morte avec exactement 3 voisins vivants le devient.
    let potentialNewCells = [];
    cells.forEach(cell => {
        potentialNewCells = potentialNewCells.concat(getNeightbors(cell.x, cell.y));
    })
    potentialNewCells.forEach(cell => {
        if (!isAlife(cell.x, cell.y) && getAlifeNeighborsCount(cell.x, cell.y) === 3) {
            newCells.add(cell);
        }
    });

    // Mettre à jour les cells
    newCells.forEach(cell => {
        cells.add(cell);
    });
    deadCells.forEach(cell => {
        cells.delete(cell);
    });

    // Retirer les doublons
    cells.forEach(cell => {
        cells.forEach(otherCell => {
            if (cell.x === otherCell.x && cell.y === otherCell.y && cell !== otherCell) {
                cells.delete(otherCell);
            }
        })
    })

}

// Main loop
setInterval(() => {
    update(cells);
    draw(canvas.getContext('2d'), cellSize, x, y);
}, updateTime);