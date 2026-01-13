const express = require('express')
const app = express()
const port = 3000
const fs =require("fs")

app.use(express.static("public"))

//Middleware 02
app.use((req, res, next) => {
  console.log("req.headers")
  req.faizan="Hi i am fazan rasool"
  fs.writeFileSync("logs.txt",`${Date.now()} is a ${req.method}`)
  console.log(`${Date.now()} is a ${req.method}`)
  //console.log("middleware1 ")
  next()
})

//Middleware 01
app.use((req, res, next) => {
 console.log("Middleware2 ")
  next()
})

app.get('/name', (req, res) => {
  res.send('Hello Faizan! '+ req.faizan)
})


app.get('/contact', (req, res) => {
  res.send('Hello my contacts!')
})


app.get('/home', (req, res) => {
  res.send('welcome my home!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
