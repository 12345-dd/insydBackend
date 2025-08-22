const express = require("express");
const mongoose = require("mongoose");
const eventRoutes = require("./src/routes/eventRoutes");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const { registerSocket } = require("./src/controllers/eventController");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://mayurpatil98607:mayur123@cluster0.kulyrnk.mongodb.net/insyd-notifications").then(()=>{
  console.log("Database is Connected")
}).catch((err)=>{
  console.log(`Error in Connected Database - ${err}`)
})

app.use("/events", eventRoutes);

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  socket.on("register", (userId) => {
    registerSocket(socket, userId);
    console.log("Socket registered for user:", userId);
  });
});

const PORT = 5000;
server.listen(PORT,()=>{
    console.log(`Server Started at port - ${PORT}`)
})




