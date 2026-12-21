// Service worker mínimo: apenas habilita a instalação como PWA.
// Não faz cache; todas as requisições vão direto para a rede.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
