const express = require('express');
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

var foods = [
    { id: 1, name: "Pizza", qty: 5 },
];

app.get("/", (req, res) => {
    res.send("Food Management Server Running...");
});

app.get("/foods", (req, res) => {
    res.json(foods);
});

app.get("/foods/:fid", (req, res) => {
    const id = parseInt(req.params.fid);
    const food = foods.find((f1) => f1.id == id);

    if (food) {
        res.json(food);
    } else {
        res.status(404).json({ msg: "Food item not found" });
    }
});

app.post("/foods", (req, res) => {
    const { id, name, qty } = req.body;
    const newFood = { id, name, qty };
    foods.push(newFood);
    res.json({ food: newFood, msg: "Food item added successfully" });
});

app.put("/foods/:fid", (req, res) => {
    const id = parseInt(req.params.fid);
    const { name } = req.body;
    const foodIndex = foods.findIndex((f1) => f1.id == id);

    if (foodIndex != -1) {
        foods[foodIndex] = { ...foods[foodIndex], name };
        res.json({ updatedFood: foods[foodIndex], msg: "Food item updated successfully" });
    } else {
        res.status(404).json({ msg: "Food item not found" });
    }
});

app.delete("/foods/:fid", (req, res) => {
    const id = parseInt(req.params.fid);
    const foodIndex = foods.findIndex((f1) => f1.id == id);

    if (foodIndex != -1) {
        foods.splice(foodIndex, 1);
        res.json({ msg: "Food item deleted successfully" });
    } else {
        res.status(404).json({ msg: "Food item not found" });
    }
});

app.listen(3000, () => {
    console.log("Server started at port 3000");
});
