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




app.get('/rankings',(req,res)=> {
    const result = db.prepare('select * from clicks').all()
    // console.log(result)
    //순위 계산해서  res하기
    
    //const array = result.map(item=>item.clicks); // 4
    
    
    // 값 오름차순 (1 -> 3 -> 5)
    const ascByValue = Object.fromEntries(
    Object.entries(result).sort(([, a], [, b]) => a - b)
    );
    console.log(ascByValue)
    res.send()

})

app.listen(4000,()=> {
    console.log('start server')
})