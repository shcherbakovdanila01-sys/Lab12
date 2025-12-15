const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Пример пользователей
const users = [
  { id: 1, name: "John Doe", job: "Developer" },
  { id: 2, name: "Jane Smith", job: "Designer" }
];

// GET /api/users
app.get("/api/users", (req, res) => {
  res.json(users);
});

// GET /api/users/:id
app.get("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

// POST /api/users
app.post("/api/users", (req, res) => {
  const { name, job } = req.body;

  if (!name || !job) {
    return res.status(400).json({ error: "Name and job are required" });
  }

  const newUser = {
    id: Math.floor(Math.random() * 1000),
    name,
    job,
    createdAt: new Date().toISOString()
  };

  // Не сохраняем на сервере (для простого задания)
  res.status(201).json(newUser);
});

// Обработка 404 для других эндпоинтов
app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
