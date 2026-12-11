const express = require('express')
const app = express()

const sqlite = require('node:sqlite')
const db = new sqlite.DatabaseSync("test.db")

db.exec(`
  CREATE TABLE IF NOT EXISTS clicks (
    name TEXT PRIMARY KEY,
    clicks INTEGER NOT NULL 
  );
`);

app.post('/count',(req,res)=> {
    const name=req.query.name
    console.log(name)
    const target = db.prepare('select * from clicks where name = ?').get(name)
   
    if (target) {
        db.prepare('update clicks set clicks = clicks+1 where name = ?').run(name)
    }
    else {
        db.prepare('insert into clicks (name,clicks) values(?,1)').run(name)
    }

   
    res.send()
})







app.get('/count',(req,res)=> {
    const name=req.query.name
    const target = db.prepare('select * from clicks where name = ?').get(name)
   
    res.send(target)
})



app.get('/rankings', (req, res) => {
    const result = db.prepare('SELECT name, clicks FROM clicks ORDER BY clicks DESC').all();

    let current = 1;

    const rankings = result.map((item, index) => {
      
        if (index > 0 && item.clicks !== result[index - 1].clicks) {
            current = index + 1;
        }

        return {
            rank: current,
            name: item.name,
            clicks: item.clicks
        };
    });

    res.send(rankings);
});

app.listen(4000,()=> {
    console.log('start server')
})