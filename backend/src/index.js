const express = require('express');
const app = express();
const cors = require("cors");
require('dotenv').config();

const main = require('./config/db');
const redisClient = require('./config/redis');
const cookieParser = require("cookie-parser");

const authRouter = require("./routes/userAuth");
const problemRouter = require("./routes/problemCreator");

// ------------------------------------
// CORS MUST BE FIRST
// ------------------------------------
app.use(cors({
    origin: "http://localhost:5174",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.options("*", cors());

// ------------------------------------
app.use(express.json());
app.use(cookieParser());

// ------------------------------------
app.use("/user", authRouter);
app.use("/problem", problemRouter);

// ------------------------------------
const initializeConnection = async () => {
    try {
        await Promise.all([main(), redisClient.connect()]);
        console.log("DB Connected");

        app.listen(process.env.PORT, () => {
            console.log("Server started on PORT:", process.env.PORT);
        });
    } catch (err) {
        console.log("Error:", err);
    }
};

initializeConnection();
