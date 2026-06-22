// server.js - 4 Haneli Oda Destekli 7/24 Bulut Sunucusu
const { PeerServer } = require('peer');

const port = process.env.PORT || 9000;

const server = PeerServer({ 
    port: port, 
    path: '/game',
    allow_discovery: true
});

console.log(`=========================================`);
console.log(`🗿 4 HANELİ ODA DESTEKLİ VOXEL BULUT SUNUCUSU AKTİF!`);
console.log(`📡 Port: ${port} | Path: /game`);
console.log(`=========================================`);