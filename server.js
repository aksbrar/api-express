// imports
import express from 'express'
import data from './data/data.js'
import {filterTheData} from './utils/filterdata.js'
import {filterPathData} from './utils/filterdata.js'

// port
const port = 8000

// app
const app = express()
const apiRouter = express.Router()

// ==== handle req =====
// functions
const defaultPath = (req, res)=> {
  let filterData = data

  // query params
  const query = req.query
  if(Object.keys(query).length > 0){
    filterData = filterTheData(query, filterData)
  }
  
  res.json(filterData)
}

const specificPath = (req, res)=>{
  let filterData = data

  // filterdata
  filterData = filterPathData(req.params, filterData)
    
  // send filtered data
  res.json(filterData)
}

// route
apiRouter.get("", defaultPath)
apiRouter.get("/:field/:term", specificPath)

// use 
app.use("/api" , apiRouter)


// listen to port
app.listen(port)