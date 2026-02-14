const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let tasks = [];

// Simple Priority Logic
function calculatePriority(urgency) {
    if (urgency === "High") return "High";
    if (urgency === "Medium") return "Medium";
    return "Low";
}

app.post("/addTask", (req, res) => {
    const { title, urgency, deadline } = req.body;

    const priority = calculatePriority(urgency);

    const newTask = {
        id: tasks.length + 1,
        title,
        urgency,
        deadline,
        priority
    };

    tasks.push(newTask);
    res.json(newTask);
});

app.get("/tasks", (req, res) => {
    res.json(tasks);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});