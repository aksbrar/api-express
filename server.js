// imports
import express from 'express'

// port
const port = 8000

// data
const celebrity = {
  type: "action hero",
  name: "JSON Statham"
}

// app
const app = express()

// ==== handle req =====
// get
app.get('/', (req, res)=> {
  res.json(celebrity)
})


// listen to port
app.listen(port)