const WebSocket = require('ws');
const server = new WebSocket.Server({ port: process.env.PORT || 10000 });

console.log('🚀 VPN Server Started!');
server.on('connection', (socket) => {
  console.log('✅ Client Connected - VPN Ready!');
  socket.send('VPN_ACTIVE');
});
