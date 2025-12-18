require('dotenv').config();

const express = require('express');
const app = express();

const PORT = process.env.PORT || 5000;
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error('API_KEY is missing in .env');
}

app.get('/', (req, res) => {
  res.send('Server running');
});

app.get('/use-key', (req, res) => {
  // Use API_KEY internally (example)
  console.log('Using API key:', API_KEY); // terminal only

  res.send('API key was used internally (not exposed)');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
