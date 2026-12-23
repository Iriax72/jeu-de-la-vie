import { presets } from './presets.js';

const container = document.querySelector('#container');

presets.forEach(preset => {
    const a = document.createElement('a');
    a.innerText = preset.name;
    a.href = './game.html?preset=' + preset.name;
    container.appendChild(a);
});