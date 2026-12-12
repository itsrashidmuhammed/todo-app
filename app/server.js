const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let todos = [];
let nextId = 1;

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    environment: process.env.APP_ENV || "local"
  });
});

// Readiness check
app.get("/ready", (req, res) => {
  res.status(200).json({ status: "ready" });
});

// Get all tasks
app.get("/api/todos", (req, res) => {
  res.json(todos);
});

// Add task
app.post("/api/todos", (req, res) => {
  const { title } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({
      error: "Task title is required"
    });
  }

  const todo = {
    id: nextId++,
    title: title.trim(),
    completed: false
  };

  todos.push(todo);
  res.status(201).json(todo);
});

// Update task
app.patch("/api/todos/:id", (req, res) => {
  const todo = todos.find(
    item => item.id === Number(req.params.id)
  );

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  if (typeof req.body.completed === "boolean") {
    todo.completed = req.body.completed;
  }

  if (typeof req.body.title === "string" && req.body.title.trim()) {
    todo.title = req.body.title.trim();
  }

  res.json(todo);
});

// Delete task
app.delete("/api/todos/:id", (req, res) => {
  const initialLength = todos.length;

  todos = todos.filter(
    item => item.id !== Number(req.params.id)
  );

  if (todos.length === initialLength) {
    return res.status(404).json({ error: "Todo not found" });
  }

  res.status(204).send();
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Todo app running on port ${PORT}`);
});