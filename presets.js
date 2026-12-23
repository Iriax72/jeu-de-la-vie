// DOM ref
const container = document.querySelector('#container');
// Charger les presets
async function chargePresets() {
    const response = await fetch('./presets.json');
    if (!response.ok) {
        alert('Erreur')
        throw new Error('Impossible de charger les presets');
    }
    return await response.json();
}
const presets = chargePresets();

// Construire les bouttons
presets.then(() => {
    alert('.then()')
    presets.forEach(preset => {
        const a = document.createElement('a');
        a.innerText = preset.name;
        a.href = './game.html';
        container.appendChild(a);
        alert('et de 1');
    });
    alert('fini !')
});