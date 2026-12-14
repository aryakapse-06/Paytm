
const express = require("express");
const app = express();

require("./db");

const userRouter = require("./routes/user");
const accountRouter = require("./routes/account");

app.use(express.json());

app.use("/api/v1/user", userRouter);
app.use("/api/v1/account", accountRouter);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
