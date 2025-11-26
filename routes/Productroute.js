import express from 'express'
import { createProduct } from '../controllers/productcontroller.js'


export const productRoute = express.Router()

productRoute.post('/create',createProduct)


