require('dotenv').config()

const express = require('express');
const app = express()

const port =   //jruri nahi h another computer me bhi same port free ho another ho skta h 

app.get('/', (req, res) => {
    res.send("hello world")
})

app.get('/twitter', (req, res) => {
    res.send('hiteshdomcom')
})

app.get('/login', (req, res) => {
    res.send('<h1>please login at chai aur code </h1>')
})

app.get('/youtube', (req, res) => {
    res.send("<h2>Chai aur code</h2>")
})
app.listen(process.env.PORT, ()=>{
    console.log(`Example app listening on port ${port}`);  
})


//congratualion built a server