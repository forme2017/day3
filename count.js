const sqlite = require('node:sqlite') // 파일 하나 = DB
const express = require('express');
const app = express()
const port = 4000

const db = new sqlite.DatabaseSync("app.db"); // 파일 하나 = DB
let count = 0


db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    clicks INTEGER NOT NULL DEFAULT 0
  );
`);






app.post('/count', (req, res) => {
    const clicks = db.prepare('SELECT * FROM users').all()
    if (clicks.length === 0) {
        db.prepare('INSERT INTO users (clicks) VALUES (0)').run()
    } else {
        db.prepare('UPDATE users SET clicks=clicks+1').run()
    }
    count++
    res.send()
})

app.get('/count', (req, res) => {
    const a  = db.prepare('SELECT * FROM users').all()
    console.log(a[0])
    res.send(a[0].click)
})



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})




