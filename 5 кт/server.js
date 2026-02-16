const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const notesRouter = require('./routes/notes');

const app = express();
app.use(bodyParser.json());

mongoose.connect('mongodb://localhost:27017/notesdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

app.use('/', notesRouter);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;