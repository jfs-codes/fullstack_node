import express from "express";

const app = express();

import http from "http";

const server = http.createServer(app);

import { Server } from "socket.io";

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

io.on("connection", (socket) => {
  console.log("A socket connected", socket.id);

  socket.on("client-sent-color", (data) => {
    io.emit("server-sent-color", data);

    // socket.broadcast.emit("server-sent-color", data);

    // socket.emit("server-sent-color", data);
  });
});

// socket.on("disconnect", () => {
//   console.log("Socket left with id", socket.id);
// });

const PORT = process.env.PORT ?? 8080;

server.listen(PORT, () => {
  console.log("Server is running on port", PORT);
});
