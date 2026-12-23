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
        alert(presets);
        presets.forEach(preset => {
            alert(1)
            const a = document.createElement('a');
            alert(2)
            a.innerText = preset.name;
            alert(3)
            a.href = './game.html';
            alert(4)
            container.appendChild(a);
            alert('et de 1');
        });
        alert('fini !')
    })
    .catch(error => console.error(error));