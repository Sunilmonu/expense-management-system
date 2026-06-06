const express = require("express");
const cors = require("cors");
const multer = require("multer");

const app = express();

app.use(cors());
app.use(express.json());

const upload = multer({
  dest: "uploads/"
});

let expenses = [];

app.get("/expenses", (req, res) => {
  res.json(expenses);
});

app.post("/expenses", upload.single("receipt"), (req, res) => {

  const {
    date,
    category,
    amount,
    description
  } = req.body;

  if (
    !date ||
    !category ||
    !amount ||
    !description
  ) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  if (isNaN(amount)) {
    return res.status(400).json({
      message: "Amount must be numeric"
    });
  }

  const expense = {
    id: Date.now(),
    date,
    category,
    amount,
    description,
    receipt: req.file ? req.file.filename : null,
    status: "Draft"
  };

  expenses.push(expense);

  res.json(expense);
});

app.put("/expenses/:id/status", (req, res) => {

  const id = Number(req.params.id);

  const { status } = req.body;

  const expense = expenses.find(
    (e) => e.id === id
  );

  if (!expense) {
    return res.status(404).json({
      message: "Expense not found"
    });
  }

  expense.status = status;

  res.json(expense);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});