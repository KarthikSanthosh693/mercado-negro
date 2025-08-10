

const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;


let items = [
  {
    id: 1,
    title: "Synthetic Nightmare Serum",
    description: "A crimson vial that whispers your darkest memories back to you.",
    price: "99 credits",
    category: "chemical"
  },
  {
    id: 2,
    title: "Stolen Neural Echo",
    description: "A fragment of someone's happiest moment... but it isn’t yours.",
    price: "500 credits",
    category: "memory"
  },
  {
    id: 3,
    title: "Clockwork Heart",
    description: "Still beating. Still warm. Still remembering.",
    price: "1200 credits",
    category: "cybernetic"
  }
];


app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));


app.get("/api/items", (req, res) => {
  const q = (req.query.q || "").toLowerCase();
  const filtered = items.filter(
    item =>
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
  );
  res.json(filtered);
});


app.post("/api/items", (req, res) => {
  const { title, description, price, category } = req.body;
  if (!title || !description) {
    return res.status(400).json({ error: "The shadows reject incomplete offerings." });
  }
  const newItem = {
    id: Date.now(),
    title,
    description,
    price: price || "unknown",
    category: category || "misc"
  };
  items.push(newItem);
  res.json({ message: "The Bazaar accepts your tribute.", item: newItem });
});


app.put("/api/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex(i => i.id === id);
  if (index === -1) return res.status(404).json({ error: "The item has vanished into the void." });

  const { title, description, price, category } = req.body;
  items[index] = {
    ...items[index],
    title: title || items[index].title,
    description: description || items[index].description,
    price: price || items[index].price,
    category: category || items[index].category
  };

  res.json({ message: "The Bazaar shifts... your item is transformed.", item: items[index] });
});


app.delete("/api/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex(i => i.id === id);
  if (index === -1) return res.status(404).json({ error: "The item dissolved into shadows." });

  const removed = items.splice(index, 1);
  res.json({ message: "The Bazaar devours your offering.", item: removed[0] });
});


app.get("/api/random", (req, res) => {
  if (items.length === 0) return res.json({ error: "The Bazaar is empty. Even the rats fled." });
  const randomItem = items[Math.floor(Math.random() * items.length)];
  res.json(randomItem);
});


app.use((req, res) => {
  res.status(404).send(`
    <html>
      <body style="background:black;color:red;text-align:center;padding:40px;font-family:monospace;">
        <h1>404 — The Path is Lost</h1>
        <p>The Bazaar doesn’t remember this place... or perhaps it wishes you hadn’t found it.</p>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`🩸 Mercado Negro listening in the dark on port ${PORT}...`);
});
