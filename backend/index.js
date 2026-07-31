const express = require("express");
const app = express();
const taskRouter = require("./routes/taskRouter")
const bodyParser = require("body-parser");
require('dotenv').config();
const cors = require("cors");
const db = require("./config/db");

app.use(cors());
app.use(bodyParser.json());

app.use('/tasks', taskRouter);

app.listen(process.env.PORT, ()=>{
    console.log("server is running on " + `${process.env.PORT}`);
})