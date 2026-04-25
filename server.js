const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static('public'));


// 🔗 MongoDB Verbindung (MongoDB Atlas)
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("MongoDB verbunden ✅"))
.catch(err => console.log(err));


// 📦 Schema für gespeicherte Eingaben
const EntrySchema = new mongoose.Schema({
  text: String,
  createdAt: { type: Date, default: Date.now }
});

const Entry = mongoose.model('Entry', EntrySchema);


// 💾 Eingabe speichern
app.post('/save', async (req, res) => {
  try {
    const newEntry = new Entry({ text: req.body.text });
    await newEntry.save();
    res.status(200).end();
  } catch (err) {
    res.status(500).send("Fehler beim Speichern");
  }
});


app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});



