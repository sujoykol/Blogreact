const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const expressLayouts = require("express-ejs-layouts");
const flash = require("connect-flash");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

require("dotenv").config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

global.io = io;

// Import Routes
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const userRoutes = require("./routes/userRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoutes = require("./routes/commentRoutes");
const frontendAuthRoutes = require("./routes/frontendAuthRoutes");

//const app = express();

const path =
    require("path");

app.use(
    "/uploads",
    express.static(
        path.join(
            __dirname,
            "uploads"
        )
    )
);

// ======================
// View Engine Configuration
// ======================
app.use(expressLayouts);
app.set("layout", "layouts/admin");
app.set("view engine", "ejs");

// ======================
// 1. GLOBAL MIDDLEWARE LAYER (Must be BEFORE routes)
// ======================
app.use(cors());
app.use(express.json()); // Parses application/json payloads cleanly
app.use(express.urlencoded({ extended: true })); // Parses form-urlencoded payloads
app.use(express.static("public"));

// ======================
// 2. SESSION & FLASH LAYER
// ======================
app.use(
    session({
        secret: "secretkey",
        resave: false,
        saveUninitialized: false,
    })
);
app.use(flash());

// Global Context Variable Injection Middleware
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
});

// ======================
// 3. ROUTING LAYER (Safe to read parsed req.body now)
// ======================
app.get("/", (req, res) => {
    res.send("Admin Panel Running");
});

app.use(authRoutes);
app.use(dashboardRoutes);
app.use(userRoutes);
app.use(categoryRoutes);
app.use(postRoutes);
app.use(commentRoutes);
app.use(frontendAuthRoutes);


io.on("connection", (socket) => {

    console.log("User Connected:", socket.id);

    socket.on("join", (role) => {
        socket.join(role);

        console.log(`Joined room: ${role}`);
    });

    socket.on("disconnect", () => {
        console.log("User Disconnected");
    });

});

// ======================
// MongoDB Connection
// ======================
console.log(process.env.MONGO_URL);

mongoose
    .connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

// ======================
// Server Initialization
// ======================
server.listen(3000, () => {
    console.log("Server Running on Port 3000");
});