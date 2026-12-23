// DOM ref
const container = document.querySelector('#container');

// Charger les presets
function chargePresets() {
    const response = await fetch('./presets.json');
    if (!response.ok) {
        throw new Error('Impossible de charger les presets');
    }
    return await response.json();
}
const presets = chargePresets();

// Construire les bouttons
presets.forEach(preset => {
    const a = document.createElement('a');
    a.innerText = preset.name;
    a.href = './game.html';
    container.appendChild(a);
})