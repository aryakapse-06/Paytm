
const path = require("node:path");
process.loadEnvFile(path.join(__dirname, "..", ".env"));
const mongoose = require("mongoose");

const express = require("express");
const app = express();

const userRouter = require("./routes/user");

app.use(express.json());

// User routes
app.use("/api/v1/user", userRouter);

async function start() {
    await mongoose.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 10000
    });
    console.log("MongoDB connected");
    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
}

start().catch(error => {
    console.error("Startup failed", error.name, error.code);
    process.exitCode = 1;
});
