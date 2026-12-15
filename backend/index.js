
const express = require("express");
const app = express();

const mongoose = require("mongoose");
const path = require("node:path");
const envFile = path.join(__dirname, ".env");
if (require("node:fs").existsSync(envFile)) process.loadEnvFile(envFile);
if (!process.env.JWT_SECRET) throw new Error("Set JWT_SECRET in backend/.env");
const mongoUri = process.env.MONGO_URI?.trim();
if (!mongoUri || /<[^>]+>|%3CNEW_PASSWORD%3E/i.test(mongoUri)) {
    console.error("Set MONGO_URI in backend/.env and replace the password placeholder with your URL-encoded database password.");
    process.exit(1);
}

const userRouter = require("./routes/user");
const accountRouter = require("./routes/account");

app.use(express.json());
app.use((error, req, res, next) => {
    if (error.type !== "entity.parse.failed") return next(error);
    res.status(400).json({
        message: "Invalid JSON. Use double quotes around field names and remove trailing commas."
    });
});

app.use("/api/v1/user", userRouter);
app.use("/api/v1/account", accountRouter);

mongoose.connect(mongoUri, { dbName: "paytm" }).then(() => {
    console.log(`MongoDB connected to ${mongoose.connection.host} / ${mongoose.connection.name}`);
    const port = process.env.PORT || 3000;
    const server = app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
    server.on("error", async (error) => {
        if (error.code === "EADDRINUSE") {
            console.error(`Port ${port} is already in use. If Paytm is running, use http://localhost:${port} in Postman. Otherwise set PORT in backend/.env to a free port.`);
        } else {
            console.error("Server failed to start", error.message);
        }
        process.exitCode = 1;
        await mongoose.disconnect();
    });
}).catch(error => {
    console.error("MongoDB connection failed", error.name, error.code || "");
    if (error.code === 18 || error.code === 8000) {
        console.error("Check the database username and password in backend/.env.");
    }
    process.exitCode = 1;
});
