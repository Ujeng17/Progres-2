const { Server } = require('socket.io');
const db = require('./config/db');
let io;
function initSocket(server) {
  io = new Server(server, { cors: { origin: '*' } });
  io.on('connection', socket => {
    console.log('socket connected', socket.id);
    socket.on('join', room => socket.join(room));
    socket.on('message', async (payload) => {
      try {
        const [id] = await db('messages').insert({
          report_id: payload.report_id,
          sender_id: payload.sender_id || null,
          text: payload.text
        });
        const msg = await db('messages').where({ id }).first();
        io.to(`report_${payload.report_id}`).emit('message', msg);
      } catch (err) {
        console.error(err);
      }
    });
  });
}
module.exports = { initSocket, getIo: () => io };
