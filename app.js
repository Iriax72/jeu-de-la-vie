import { presets, defaultPreset } from "./presets.js";

// Params
const params = new URLSearchParams(window.location.search);
const presetParam = params.get('preset');
alert(presetParam);
alert(Object.hasOwn(presets, presetParam))
const presetName = (presetParam && Object.hasOwn(presets, presetParam)) ? presetParam : defaultPreset;
const preset = presets.find(p => p.name === presetName);

// DOM ref
const canvas = document.querySelector('#main-canvas');
const ctx = canvas.getContext('2d');
const gridCheckbox = document.querySelector('#grid');
const creationModeCheckbox = document.querySelector('#creation-mode');
const stopInput = document.querySelector('#stop');
const speedRange = document.querySelector('#speed');

// User's settings
let updateInterval = 4000 / speedRange.value; // [ms]
let drawInterval = Math.min(updateInterval, 100); // [ms]
let cellSize = 20; // [px]

// Initial state
const startX = 0; // [px]
const startY = 0; // [px]
let mouseX = 0;
let mouseY = 0;
let mouseStartX = 0; // [px]
let mouseStartY = 0; // [px]
let x = startX / cellSize; // [cell]
let y = startY / cellSize; // [cell]
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const cells = new Set(preset.initialState);

// EventListeners pour l'interface user
canvas.addEventListener('pointerdown', (event) => {
    mouseStartX = event.clientX + x * cellSize;
    mouseStartY = event.clientY + y * cellSize;
});
canvas.addEventListener('pointermove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    if (event.buttons === 1) {
        x = startX - (mouseX - mouseStartX) / cellSize;
        y = startY - (mouseY - mouseStartY) / cellSize;
    }
});
canvas.addEventListener('wheel', (event) => {
    cellSize -= 0.001 * event.deltaY;
    cellSize = Math.max(3, Math.min(cellSize, 100));

    // centrer le zoom sur la souris
    x -= (mouseX) / 2;
    y -= (mouseY) / 2;
});

canvas.addEventListener('click', (event) => {
    if (!creationModeCheckbox.checked) {
        return;
    }
    if (event.buttons === 0) {
        cells.add({
            x: Math.floor(event.clientX / cellSize + x),
            y: Math.floor(event.clientY / cellSize + y)
        });
    } else if (event.buttons === 2) {
        cells.forEach(cell => {
            if (cell.x === Math.floor(event.clientX / cellSize + x) && cell.y === Math.floor(event.clientY / cellSize + y)) {
                cells.delete(cell);
            }
        });
    }
});

speedRange.addEventListener('input', () => {
    updateInterval = 4000 / speedRange.value;
    drawInterval = Math.min(updateInterval, 100);

    clearInterval(updateTimer);
    clearInterval(drawTimer);

    updateTimer = setInterval(() => {
        if (stopInput.checked) return;
        update(cells);
    }, updateInterval);

    drawTimer = setInterval(() => {
        draw(ctx, cellSize, x, y);
    }, drawInterval);
});

// Utilitaire
function isAlife(x, y) {
    let ret = false;
    for (const cell of cells) {
        if (cell.x === Math.floor(x) && cell.y === Math.floor(y)) {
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
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // draw cells
    for (let i = Math.floor(x) - 1; i < canvas.width / cellSize + 1; i++) {
        for (let j = Math.floor(y) - 1; j < canvas.height / cellSize + 1; j++) {
            ctx.fillStyle = isAlife(i, j) ? 'white' : 'black';
            ctx.fillRect(
                (i - x) * cellSize,
                (j - y) * cellSize,
                cellSize,
                cellSize
            );
        }
    }

    // draw grid
    if (gridCheckbox.checked) {
        ctx.fillStyle = 'grey';
        for (let i = x % 1; i < canvas.width / cellSize + 1; i++) {
            ctx.fillRect(i * cellSize, 0, 1, canvas.height);
        }
        for (let j = y % 1; j < canvas.height / cellSize + 1; j++) {
            ctx.fillRect(0, j * cellSize, canvas.width, 1);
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

// Main loops
let updateTimer = setInterval(() => {
    if (stopInput.checked) return;
    update(cells);
}, updateInterval);

let drawTimer = setInterval(() => {
    draw(ctx, cellSize, x, y);
}, drawInterval);