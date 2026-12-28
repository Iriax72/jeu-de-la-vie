export function registerPWA() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker
                .register('./sw.js', { scope: './' })
                .catch((e) => {console.error('Erreur SW: ' + e);});
        });
    }
}