
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// In-memory grocery products
let groceries = [
    {
        id: 1,
        name: "Rice",
        price: 75000,
        quantity: 10,
        category: "Grains"
    },
    {
        id: 2,
        name: "Beans",
        price: 35000,
        quantity: 15,
        category: "Grains"
    },
    {
        id: 3,
        name: "Milk",
        price: 2500,
        quantity: 20,
        category: "Dairy"
    }
];

// 1. GET ALL GROCERIES
app.get("/groceries", (req, res) => {
    res.status(200).json({
        message: "All grocery products",
        data: groceries
    });
});

// 2. GET A SINGLE GROCERY BY ID
app.get("/groceries/:id", (req, res) => {
    const id = Number(req.params.id);

    const grocery = groceries.find(item => item.id === id);

    if (!grocery) {
        return res.status(404).json({
            message: "Grocery product not found"
        });
    }

    res.status(200).json({
        message: "Product found",
        data: grocery
    });
});

// 3. ADD A NEW GROCERY
app.post("/groceries", (req, res) => {
    const { name, price, quantity, category } = req.body;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof price !== "number" ||
        !Number.isFinite(price) ||
        price < 0
    ) {
        return res.status(400).json({
            message: "Valid product name and price are required"
        });
    }

    const newGrocery = {
        id: groceries.length
            ? Math.max(...groceries.map(item => item.id)) + 1
            : 1,
        name: name.trim(),
        price,
        quantity: quantity ?? 0,
        category: category ?? "General"
    };

    groceries.push(newGrocery);

    res.status(201).json({
        message: "Grocery product added successfully",
        data: newGrocery
    });
});

// 4. UPDATE A GROCERY
app.put("/groceries/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = groceries.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Grocery product not found"
        });
    }

    const { name, price, quantity, category } = req.body;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof price !== "number" ||
        !Number.isFinite(price) ||
        price < 0
    ) {
        return res.status(400).json({
            message: "Valid product name and price are required"
        });
    }

    const updatedGrocery = {
        id,
        name: name.trim(),
        price,
        quantity: quantity ?? 0,
        category: category ?? "General"
    };

    groceries[index] = updatedGrocery;

    res.status(200).json({
        message: "Grocery product updated successfully",
        data: updatedGrocery
    });
});

// 5. DELETE A GROCERY
app.delete("/groceries/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = groceries.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Grocery product not found"
        });
    }

    const deletedGrocery = groceries.splice(index, 1)[0];

    res.status(200).json({
        message: "Grocery product deleted successfully",
        data: deletedGrocery
    });
});

// START SERVER
app.listen(PORT, () => {
    console.log(`Grocery Store API running on http://localhost:${PORT}`);
});
