const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Task = require("./models/task");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected!");

       
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });

app.get("/api/tasks", async (req, res) => {
    try {
        const tasks = await Task.find();

        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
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

 app.delete("/api/tasks/:id", async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);

        res.json({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put("/api/tasks/:id", async (req, res) => {
    try {
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});



  app.listen(3000, () => {
            console.log("Server running on http://localhost:3000");
        });


