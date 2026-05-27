const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  // 1. Send the caller’s connection request to the receiver
  socket.on("offer", (data) => {
    socket.broadcast.emit("offer", data);
  });

  // 2. Send the receiver’s reply back to the caller
  socket.on("answer", (data) => {
    socket.broadcast.emit("answer", data);
  });

  // 3. Exchange network connection details between both users so they can connect directly
  socket.on("ice-candidate", (data) => {
    socket.broadcast.emit("ice-candidate", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(5000, () => console.log("Signaling server running on port 5000"));
