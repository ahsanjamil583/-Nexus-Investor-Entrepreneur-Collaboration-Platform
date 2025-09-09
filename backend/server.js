const express = require("express");
const dotenv = require("dotenv").config();
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();

require("./connection/ConnectionDB");
const users = require("./routes/Users");
const userDetails = require("./routes/UserDetails");
const chats = require("./routes/Chats");
const messages = require("./routes/Messages");
const collabrations = require("./routes/Collabrations");
const calendars = require("./routes/Calendars");
const documents = require("./routes/Documents");
const deals = require("./routes/Deals");

app.use(express.json());
app.use(cors());
app.use("/users", users);
app.use("/userDetails", userDetails);
app.use("/chats", chats);
app.use("/messages", messages);
app.use("/collabrations", collabrations);
app.use("/calendars", calendars);
app.use("/documents", documents);
app.use("/deals", deals);


const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

const userSocketMap = new Map();

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  socket.on("register-user", (userId) => {
    userSocketMap.set(userId, socket.id);
    console.log(`User ${userId} registered with socket ${socket.id}`);
  });

  socket.on("join-chat", (chatId) => {
    if (!chatId) return;
    socket.join(chatId);
    console.log(`Socket ${socket.id} joined chat ${chatId}`);
  });

  socket.on("send-message", (data) => {
    if (!data?.chatId) return;
    socket.to(data.chatId).emit("receive-message", data);
  });

  socket.on("call-user", ({ chatId, from, to, offer }) => {
    if (!chatId || !offer) return;
    console.log("call-user -> from:", from, "to:", to, "offer:", offer.type);
    
    const toSocketId = userSocketMap.get(to);
    if (toSocketId) {
      socket.to(toSocketId).emit("incoming-call", { 
        chatId, 
        from, 
        offer 
      });
    } else {
      console.log("Recipient not found:", to);
    }
  });

  socket.on("accept-call", ({ chatId, to, answer }) => {
    if (!chatId || !answer) return;
    console.log("accept-call -> to:", to, "answer:", answer.type);
    
    const toSocketId = userSocketMap.get(to);
    if (toSocketId) {
      socket.to(toSocketId).emit("call-accepted", { 
        chatId, 
        answer 
      });
    } else {
      console.log("Caller not found:", to);
    }
  });

  socket.on("reject-call", ({ chatId, to }) => {
    if (!chatId) return;
    console.log("reject-call -> to:", to);
    
    const toSocketId = userSocketMap.get(to);
    if (toSocketId) {
      socket.to(toSocketId).emit("call-rejected", { chatId });
    }
  });

  socket.on("ice-candidate", ({ chatId, to, candidate }) => {
    if (!chatId || !candidate) return;
    console.log("ice-candidate -> to:", to);
    
    const toSocketId = userSocketMap.get(to);
    if (toSocketId) {
      socket.to(toSocketId).emit("ice-candidate", { 
        chatId, 
        candidate 
      });
    }
  });

  socket.on("end-call", ({ chatId, to }) => {
    if (!chatId) return;
    console.log("end-call -> to:", to);
    
    const toSocketId = userSocketMap.get(to);
    if (toSocketId) {
      socket.to(toSocketId).emit("call-ended", { chatId });
    }
  });

  socket.on("disconnect", () => {
    for (let [userId, socketId] of userSocketMap.entries()) {
      if (socketId === socket.id) {
        userSocketMap.delete(userId);
        break;
      }
    }
    console.log("User Disconnected:", socket.id);
  });
});

const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`Listening on port ${port}...`));