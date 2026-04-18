const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory data store
let items = [];
let idCounter = 1;

/**
 * CREATE
 */
app.post("/items", (req, res) => {
  const { name } = req.body;

  const newItem = {
    id: idCounter++,
    name
  };

  items.push(newItem);
  res.status(201).json(newItem);
});

/**
 * READ ALL
 */
app.get("/items", (req, res) => {
  res.json(items);
});

/**
 * READ ONE
 */
app.get("/items/:id", (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  res.json(item);
});

/**
 * UPDATE
 */
app.put("/items/:id", (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  const { name } = req.body;
  item.name = name;

  res.json(item);
});

/**
 * DELETE
 */
app.delete("/items/:id", (req, res) => {
  const index = items.findIndex(i => i.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "Item not found" });
  }

  const deletedItem = items.splice(index, 1);
  res.json(deletedItem);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});