const express = require('express');
const app = express()
const port = 4000

app.get('/', (req, res) => {
    console.log(req.query)
    console.log(req.query.id)
    
    console.log(req.query.pw)
  res.send('Hello Get!')
})

app.post('/', (req, res) => {
  res.send('Hello Post!')
})

app.get('/calculate',(req,res)=> {
    const a = req.query.a
    const b = req.query.b
    const type = req.query.type
    //console.log(typeof type)
    console.log(type)
    if (type=='+') {
        return res.send(Number(a)+Number(b))
    }
    
    else if (type=='-') {
        return res.send(Number(a)-Number(b))
    }
    else {
         return res.send("잘 좀 입력하세요")
    }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})




