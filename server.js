const express = require('express');
const app = express();

app.use(express.json());

let users = [];

// GET users
app.get('/users', (req, res) => {
  res.json(users);
});

// POST user
app.post('/users', (req, res) => {
  const user = req.body;
  users.push(user);
  res.json({ message: "User added", user });
});

// PUT user
app.put('/users/:id', (req, res) => {
  const id = req.params.id;
  users[id] = req.body;
  res.json({ message: "User updated" });
});

// DELETE user
app.delete('/users/:id', (req, res) => {
  const id = req.params.id;
  users.splice(id, 1);
  res.json({ message: "User deleted" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});