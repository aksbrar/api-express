// imports
import express from 'express'
import data from './data/data.js'

// port
const port = 8000

// app
const app = express()

// ==== handle req =====
// get
app.get('/', (req, res)=> {
  res.json(data)
})


// listen to port
app.listen(port)