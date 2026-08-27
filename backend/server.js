const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Task = require("./models/task");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Bootcamp Backend is Running!");
});
app.post("/api/tasks", async (req, res) => { 
try { 
const task = new Task(req.body); 
const savedTask = await task.save(); 
res.status(201).json(savedTask); 	
        } catch (error) { 
res.status(500).json({ message: error.message }); 
    }
 });


mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected!");

        app.listen(3000, () => {
            console.log("Server running on http://localhost:3000");
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });