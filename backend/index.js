const express = require("express");
const mongoose = require("mongoose");
const path = require("node:path");

const app = express();
app.use(express.json());
app.use("/api/v1/user", require("./routes/user"));

async function connectDB() {
  if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
    process.loadEnvFile(path.join(__dirname, "..", ".env"));
  }
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
  console.log("Connected to MongoDB");
}

if (require.main === module) {
  connectDB().then(() => {
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log(`Backend listening on port ${port}`));
  }).catch(error => {
    console.error("Backend startup failed", error.name, error.code);
    process.exitCode = 1;
  });
}

module.exports = { app, connectDB };

