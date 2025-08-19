// imports
import express from 'express'
import { defaultPath } from '../controllers/controller.js'
import { specificPath } from '../controllers/controller.js'

// create router
export const apiRouter = express.Router()

// route
apiRouter.get("", defaultPath)
apiRouter.get("/:field/:term", specificPath)