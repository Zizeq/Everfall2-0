const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // Allow React to talk to us
app.use(express.json()); // Allow JSON data

// 1. A simple test endpoint
app.get('/', (req, res) => {
  res.json({ message: "Connected to Everfall Core" });
});

// 2. A placeholder for saving (we will flesh this out later)
app.post('/api/save', (req, res) => {
  console.log("Received Save Data:", req.body);
  res.json({ status: "success", slot: req.body.slot });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});