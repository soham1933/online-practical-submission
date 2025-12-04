// server/socket.js
let ioInstance = null;

module.exports = {
  init: (server) => {
    const { Server } = require("socket.io");
    ioInstance = new Server(server, { cors: { origin: "*" } });

    ioInstance.on("connection", (socket) => {
      console.log("Socket connected:", socket.id);
      socket.on("joinRoom", (room) => {
        try { socket.join(room); } catch (e) { console.warn("joinRoom error", e); }
      });
      socket.on("disconnect", () => { /* optional cleanup */ });
    });

    return ioInstance;
  },

  get: () => ioInstance,
};
