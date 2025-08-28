const express = require("express");

const app = express();

const PORT = 3000;

const quotes = [ "Code is like humor. When you have to explain it, it’s bad",  "Programs must be written for people to read, and only incidentally for machines to execute.",
"Before software can be reusable it first has to be usable",
"Simplicity is the soul of efficiency."

];

app.get("/quote", (req, res) => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    res.json({quote: quotes[randomIndex]});
});

app.get("/", (req, res) => {
  res.send("Welcome! Visit /quote to get a random quote.");
});



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});