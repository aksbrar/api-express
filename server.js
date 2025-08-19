// imports
import express from 'express'
import { apiRouter } from './routers/route.js'

// port
const port = 8000

// app
const app = express()

// use 
app.use("/api" , apiRouter)

// listen to port
app.listen(port)