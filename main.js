

// MONGO DB PART

const mongoose = require("mongoose");

mongoose.connect("mongodb://expenseuser:expense123@ac-ihlydld-shard-00-00.hcit3wp.mongodb.net:27017,ac-ihlydld-shard-00-01.hcit3wp.mongodb.net:27017,ac-ihlydld-shard-00-02.hcit3wp.mongodb.net:27017/?ssl=true&replicaSet=atlas-2gugpo-shard-0&authSource=admin&appName=expenseChatBot")
.then(() => {
    console.log("✅ MongoDB Connected");
})
.catch(err => {
    console.log("❌ Mongo Error:", err);
});

// Connection events
mongoose.connection.on("connected", () => {
    console.log("🟢 Mongoose connected");
});

mongoose.connection.on("error", (err) => {
    console.log("🔴 Mongoose error:", err);
});

mongoose.connection.on("disconnected", () => {
    console.log("🟠 Mongoose disconnected");
});


// SCHEMA
const expenseSchema = new mongoose.Schema({
    amount: Number,
    category: String,
    note: String,
    time: Date
});

// MODEL
const Expense = mongoose.model("Expense", expenseSchema);

// JS PART

const express = require("express");
const cors = require("cors");   // 👈 ADD THIS

const app = express();

app.use(cors());                // 👈 ADD THIS

app.use(express.urlencoded({ extended: false }));

// CATEGORY RULES
function detectCategory(text) {
    text = text.toLowerCase();

    if (text.includes("swiggy") || text.includes("zomato") || text.includes("food")) {
        return "Food";
    }
    if (text.includes("uber") || text.includes("ola") || text.includes("travel")) {
        return "Transport";
    }
    if (text.includes("amazon") || text.includes("shopping") || text.includes("gift")) {
        return "Shopping";
    }

    return "Other";
}

// PARSER
function parseMessage(message) {
    const parts = message.trim().split(" ");

    const amount = parseInt(parts[0]);
    const note = parts.slice(1).join(" ");

    const category = detectCategory(message);

    return {
        amount,
        category,
        note,
        time: new Date()
    };
}

//WEBHOOK
app.post("/webhook", async (req, res) => {
    try {
        console.log("📩 Incoming webhook hit");
        const message = req.body.Body;

        const expenseData = parseMessage(message);

        const expense = new Expense(expenseData);

        const savedExpense = await expense.save();
        console.log("✅ SAVED TO DB:", savedExpense);

        console.log("Saved:", expenseData);

        res.send("OK");
    } catch (err) {
        console.error("Error:", err);
        res.sendStatus(500);
    }
});

// GET ALL EXPENSES
app.get("/expenses", async (req, res) => {
    try {
        const expenses = await Expense.find().sort({ time: -1 });

        res.json(expenses);

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Failed to fetch expenses" });
    }
});


// GET SUMMARY
app.get("/summary", async (req, res) => {
    try {

        const expenses = await Expense.find();

        let total = 0;
        const categories = {};

        expenses.forEach(exp => {

            total += exp.amount;

            if (!categories[exp.category]) {
                categories[exp.category] = 0;
            }

            categories[exp.category] += exp.amount;
        });

        res.json({
            total,
            categories
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Failed to fetch summary" });
    }
});

// DELETE expense
app.delete("/expense/:id", async (req, res) => {
    try {

        await Expense.findByIdAndDelete(req.params.id);

        res.json({ message: "Expense deleted" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Delete failed" });
    }
});

// ADD expense manually
app.post("/add-expense", express.json(), async (req, res) => {
    try {

        const expense = new Expense({
            amount: req.body.amount,
            category: req.body.category,
            note: req.body.note,
            time: new Date()
        });

        await expense.save();

        res.json({ message: "Expense added" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Add failed" });
    }
});

// DELETE expense
app.delete("/expense/:id", async (req, res) => {
    try {

        await Expense.findByIdAndDelete(req.params.id);

        res.json({ message: "Expense deleted" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Delete failed" });
    }
});

// UPDATE expense
app.put("/expense/:id", express.json(), async (req, res) => {
    try {

        const updatedExpense =
            await Expense.findByIdAndUpdate(

                req.params.id,

                {
                    amount: req.body.amount,
                    category: req.body.category,
                    note: req.body.note
                },

                {returnDocument: 'after'}
            );

        res.json(updatedExpense);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: "Update failed"
        });
    }
});

app.listen(3000, () => console.log("Server running"));