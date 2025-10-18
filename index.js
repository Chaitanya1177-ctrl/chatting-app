// const { Socket } = require('dgram');
// const express = require('express');
// const http = require('http');
// const { Server } = require('socket.io');

// const app = express();
// const server = http.createServer(app); // ✅ FIXED
// const io = new Server(server);         // ✅ Now works

// app.use(express.static('public'));

// const PORT = 3000;

// // Root route
// app.get('/', (req, res) => {
//     return res.sendFile(__dirname + '/public/index.html'); // ✅ FIXED
// });

// io.on('connection',(socket)=>{
//     console.log('a ueser conneted'+socket.id);
// })
// // Start server
// server.listen(PORT, () => { // ✅ FIXED
//   console.log(`Express server running at http://localhost:${PORT}`);
// });















// const express = require('express');
// const http = require('http');
// const { Server } = require('socket.io');

// const app = express();
// const server = http.createServer(app); // ✅ FIXED
// const io = new Server(server);         // ✅ Now works

// app.use(express.static('public'));

// const PORT = 3000;

// // Root route
// app.get('/', (req, res) => {
//     return res.sendFile(__dirname + '/public/index.html'); // ✅ FIXED
// });

// io.on('connection', (socket) => {
//     console.log('A user connected: ' + socket.id); // ✅ spelling fixed
// });

// // Start server
// server.listen(PORT, () => {
//     console.log(`Express server running at http://localhost:${PORT}`);
// });


















// const express = require('express');
// const http = require('http');
// const { Server } = require('socket.io');

// const app = express();
// const server = http.createServer(app); // ✅ FIXED
// const io = new Server(server);         // ✅ Now works

// app.use(express.static('public'));

// const PORT = 3000;

// // Root route
// app.get('/', (req, res) => {
//     return res.sendFile(__dirname + '/public/index.html'); // ✅ FIXED
// });

// io.on('connection', (socket) => {
//     console.log('A user connected: ' + socket.id); // ✅ spelling fixed
//     socket.on('message',(msg)=>{
//         console.log(msg)
//     })
// });

// // Start server
// server.listen(PORT, () => {
//     console.log(`Express server running at http://localhost:${PORT}`);
// });










// const express = require('express');
// const http = require('http');
// const { Server } = require('socket.io');

// const app = express();
// const server = http.createServer(app);
// const io = new Server(server);

// app.use(express.static('public'));

// const PORT = 3000;

// app.get('/', (req, res) => {
//     res.sendFile(__dirname + '/public/index.html');
// });

// io.on('connection', (socket) => {
//     console.log('A user connected: ' + socket.id);

//     socket.on('message', (msg) => {
//         console.log(`Received message: ${msg}`);
//         // Broadcast to all clients (including sender)
//         io.emit('message', msg);
//     });

//     socket.on('disconnect', () => {
//         console.log('User disconnected: ' + socket.id);
//     });
// });

// server.listen(PORT, () => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });










const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

const PORT = 3000;

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

io.on('connection', (socket) => {
    console.log('A user connected: ' + socket.id);

    socket.on('message', (msg) => {
        console.log(`Received message: ${msg}`);
        // Broadcast to all clients (including sender)
        io.emit('message', msg);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected: ' + socket.id);
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
