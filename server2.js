// server.js — annotated starter

// 1. Load express (installed with `npm install express`)
const express = require("express");

// 2. Create the app
const app = express();

// 3. Allow JSON in request bodies (needed for POST/PUT JSON requests)
app.use(express.json());

// 4. Use an environment port if provided (useful when deploying), fallback to 3000
const PORT = process.env.PORT || 3000;

// 5. In-memory "database" (just an array for demo)
const quotes = [
  "Code is like humor. When you have to explain it, it’s bad.",
  "Programs must be written for people to read, and only incidentally for machines to execute.",
  "Before software can be reusable it first has to be usable.",
  "Simplicity is the soul of efficiency."
];

// 6. Root route for convenience (so `GET /` doesn't say 'Cannot GET /')
app.get("/", (req, res) => {
  res.send("Welcome — visit /quote for a random quote or /quotes to see all.");
});

// 7. GET /quote -> returns one random quote
app.get("/quote", (req, res) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  res.json({ quote: quotes[randomIndex] });
});

// 8. GET /quotes -> returns all quotes (array)
app.get("/quotes", (req, res) => {
  res.json({ quotes });
});

// 9. GET /quote/:index -> route parameter to get quote by index (0-based)
app.get("/quote/:index", (req, res) => {
  const idx = Number(req.params.index);
  if (Number.isNaN(idx) || idx < 0 || idx >= quotes.length) {
    return res.status(400).json({ error: "Invalid index" });
  }
  res.json({ quote: quotes[idx] });
});

// 10. POST /quotes -> add a quote (expects JSON { "quote": "..." })
app.post("/quotes", (req, res) => {
  const { quote } = req.body;
  if (!quote || typeof quote !== "string") {
    return res.status(400).json({ error: "Provide a quote string in JSON body" });
  }
  quotes.push(quote);
  res.status(201).json({ message: "Quote added", quote });
});

// 11. Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
