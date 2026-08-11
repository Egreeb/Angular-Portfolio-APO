import express from 'express'
import { Login, Register } from '../Controllers/User.js'

const router = express.Router()

// USER REGISTER
router.post('/register', Register)
router.post('/login', Login)

export default router