export function registerPWA() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            const swUrl = new URL('../sw.js', import.meta.url);
            navigator.serviceWorker
                .register(swUrl, { scope: '../' })
                .catch((e) => {console.error('Erreur SW: ' + e);});
        });
    }
}