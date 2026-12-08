// מגיש: ליאון מברין
// כיתה: 51/1

const express = require('express')
const logger = require('./logger.js')

const app = express();
const PORT = 3000;


app.use(logger);

const admin = (req, res, next) => {
  if (req.query.user !== "admin") {
    return res.status(403).send("Access Denied");
  }
  next();
}

app.get('/', (_req, res) => {
  res.send('ברוכים הבאים לדף הבית!');
});

app.get('/admin',admin, (_req, res) => {
  res.send('ברוכים הבאים לעמוד הניהול!');
});

app.get('/public', (_req, res) => {
  res.send('זהו דף ציבורי.');
});

app.listen(PORT, () => {
  console.log(`The server runs on port ${PORT}`);
});