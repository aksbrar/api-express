// imports
import express from 'express'
import data from './data/data.js'
import filterTheData from './utils/filterdata.js'

// port
const port = 8000

// app
const app = express()

// ==== handle req =====
// get
app.get('/api', (req, res)=> {
  let filterData = data

  // query params
  const query = req.query
  if(Object.keys(query).length > 0){
    filterData = filterTheData(query, filterData)
  }
  
  res.json(filterData)
})

app.get("/api/:cateogary/:type", (req, res)=>{
  console.log(req.params)
  res.json()
})


// listen to port
app.listen(port)