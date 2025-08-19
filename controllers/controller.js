// imports
import data from '../data/data.js'
import {filterTheData} from '../utils/filterdata.js'
import {filterPathData} from '../utils/filterdata.js'

export const defaultPath = (req, res)=> {
  let filterData = data

  // query params
  const query = req.query
  if(Object.keys(query).length > 0){
    filterData = filterTheData(query, filterData)
  }
  
  res.json(filterData)
}

export const specificPath = (req, res)=>{
  let filterData = data

  // filterdata
  filterData = filterPathData(req.params, filterData)
  
  // if no match
  if(filterData.length === 0){
    return res.status(404).json({message : "requested item does not exist"})
  }

  // send filtered data
  res.json(filterData)
}