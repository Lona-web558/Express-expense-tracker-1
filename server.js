const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let expenses = [];

// Get all expenses
app.get("/api/expenses", (req, res) => {
    res.json(expenses);
});

// Add expense
app.post("/api/expenses", (req, res) => {
    const { title, amount } = req.body;

    if (!title || !amount) {
        return res.status(400).json({
            message: "Title and amount are required"
        });
    }

    const expense = {
        id: Date.now(),
        title,
        amount: Number(amount)
    };

    expenses.push(expense);

    res.status(201).json(expense);
});

// Delete expense
app.delete("/api/expenses/:id", (req, res) => {
    const id = Number(req.params.id);

    expenses = expenses.filter(exp => exp.id !== id);

    res.json({
        message: "Expense deleted"
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});