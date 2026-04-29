const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// In-memory storage
let colors = [];

// GET all
app.get('/api/colors', (req, res) => {
  console.log("📥 GET:", colors);
  res.json(colors);
});

// ADD
app.post('/api/colors', (req, res) => {
  const { name, hex } = req.body;

  const newColor = {
    id: Date.now().toString(),
    name,
    hex
  };

  colors.push(newColor);

  console.log("➕ Added:", newColor);

  res.json(newColor);
});

// UPDATE
app.put('/api/colors/:id', (req, res) => {
  const { id } = req.params;
  const { name, hex } = req.body;

  colors = colors.map(c =>
    c.id === id ? { ...c, name, hex } : c
  );

  console.log("✏️ Updated:", id);

  res.json({ message: "Updated" });
});

// DELETE
app.delete('/api/colors/:id', (req, res) => {
  const { id } = req.params;

  colors = colors.filter(c => c.id !== id);

  console.log("❌ Deleted:", id);

  res.json({ message: "Deleted" });
});

// HOME
app.get('/', (req, res) => {
  res.send("API running (No DB)");
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});