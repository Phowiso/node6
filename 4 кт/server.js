const express = require('express');
const fs = require('fs');
const crypto = require('crypto');
const app = express();
const PORT = 3000;

// Загружаем базу данных или создаём новую
let db = {};
const dbFile = './db.json';

if (fs.existsSync(dbFile)) {
    db = JSON.parse(fs.readFileSync(dbFile, 'utf8'));
}

// Сохранение базы данных
function saveDB() {
    fs.writeFileSync(dbFile, JSON.stringify(db, null, 2));
}

// Создать короткий URL
app.get('/create', (req, res) => {
    const originalUrl = req.query.url;
    if (!originalUrl) return res.status(400).send('No URL provided');

    const shortId = crypto.randomBytes(3).toString('hex');
    db[shortId] = originalUrl;
    saveDB();

    res.send(`http://localhost:${PORT}/${shortId}`);
});

// Редирект по короткому URL
app.get('/:id', (req, res) => {
    const id = req.params.id;

    if (db[id]) {
        res.redirect(db[id]);
    } else {
        res.status(404).send('Short URL not found');
    }
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));