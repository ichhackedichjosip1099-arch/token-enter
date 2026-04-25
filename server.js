// ======= SERVER (Node.js) =======
// Datei: server.js

const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static('public'));

app.post('/save', (req, res) => {
  const text = req.body.text + '\n';

  fs.appendFile('eingaben.txt', text, (err) => {
    if (err) {
      return res.status(500).end();
    }
    res.end(); // keine Meldung mehr
  });
});

app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});
