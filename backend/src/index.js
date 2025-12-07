require('dotenv').config();
const http = require('http');
const app = require('./app');
const server = http.createServer(app);
const { initSocket } = require('./socket');
initSocket(server);
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
