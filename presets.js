// DOM ref
const container = document.querySelector('#container');
alert('on a le c')
// Charger les presets
async function chargePresets() {
    alert(1)
    const response = await fetch('./presets.json');
    alert(2)
    if (!response.ok) {
        alert('Erreur')
        throw new Error('Impossible de charger les presets');
    }
    alert(3)
    return await response.json();
}
const presets = chargePresets();
alert('presets chargés')
alert(presets)

// Construire les bouttons
async function makeButtons() {
    presets.forEach(preset => {
        const a = document.createElement('a');
        a.innerText = preset.name;
        a.href = './game.html';
        container.appendChild(a);
    });
}
presets.then(makeButtons());