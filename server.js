const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'todos.json');

app.use(cors());
app.use(bodyParser.json());

// Serve static files from 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// API routes

app.get('/todos', (req, res) => {
  const todos = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(todos);
});

app.post('/todos', (req, res) => {
  const todos = JSON.parse(fs.readFileSync(DATA_FILE));
  const newTask = { id: Date.now(), text: req.body.text };
  todos.push(newTask);
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
  res.json(newTask);
});

app.delete('/todos/:id', (req, res) => {
  let todos = JSON.parse(fs.readFileSync(DATA_FILE));
  todos = todos.filter(t => t.id != req.params.id);
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
  res.json({ success: true });
});

// Fallback to index.html for any unknown routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
