// DOM ref
const container = document.querySelector('#container');
// Charger les presets
fetch('./presets.json')
    .then(response => {
        if (!response.ok) {
            alert('Erreur')
            throw new Error('Impossible de charger les presets');
        }
        return response.json()
    })
    .then(presets => {
        presets.forEach(preset => {
            const a = document.createElement('a');
            a.innerText = preset.name;
            a.href = './game.html';
            container.appendChild(a);
        });
    })
    .catch(error => console.error(error));