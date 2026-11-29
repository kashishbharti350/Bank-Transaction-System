const express = require("express");

const authRoutes = require("./routes/auth.routes")


const app = express();


app.use("/api/auth",authRouter);

module.exports = app