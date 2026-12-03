
const express = require("express");
const cors = require("cors");
const crypto = require("crypto");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const sessions = new Map();

const puzzles = {
  1: ["free fire"],
  2: ["dude"],
  3: ["curious"],
  4: ["kind & straightforward"]
};

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "SKY Backend Online",
    supportedPuzzles: 4
  });
});

app.post("/api/access", (req, res) => {
  const { code } = req.body;

  if (code !== process.env.ACCESS_CODE) {
    return res.status(401).json({
      success: false,
      message: "Wrong code! Try again, curious cat."
    });
  }

  const token = crypto.randomBytes(32).toString("hex");

  sessions.set(token, {
    puzzlesSolved: []
  });

  res.json({ success: true, token });
});

app.post("/api/puzzle", (req, res) => {
  const { token, puzzleId, answer } = req.body;
  const session = sessions.get(token);
  const id = Number(puzzleId);

  if (!session) {
    return res.status(401).json({
      success: false,
      message: "Session expired. Enter again."
    });
  }

  if (!puzzles[id]) {
    return res.status(400).json({
      success: false,
      message: "Unknown puzzle ID: " + id
    });
  }

  if (session.puzzlesSolved.includes(id)) {
    return res.json({
      success: true,
      message: "Already solved!"
    });
  }

  const normalizedAnswer = String(answer || "")
    .trim()
    .toLowerCase();

  const correct = puzzles[id].includes(normalizedAnswer);

  if (!correct) {
    return res.status(400).json({
      success: false,
      message: "Not quite! Think again, SKY."
    });
  }

  session.puzzlesSolved.push(id);

  res.json({
    success: true,
    solved: session.puzzlesSolved.length,
    allSolved: session.puzzlesSolved.length === 4
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`SKY Backend running on port ${PORT}`);
});
 
