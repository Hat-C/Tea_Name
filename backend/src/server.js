import express from 'express';
import userRouter from './routes/user.route.js';
//var express = require("express");

const app = express();
app.use(express.json());

//const DBRouter = require("/config/databaseValues.js");
app.use("/api/v1/users", userRouter);

export default app;
//app.use("/src", DBRouter);

/*
app.use("/", function (req, res) {
    res.send ("Welcome to User application");
});

app.listen(3000);

console.log("Server running at http://localhost:3000/");

module.exports = app;*/