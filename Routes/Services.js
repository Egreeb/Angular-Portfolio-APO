import express from 'express'
import { addService, deleteById, getallService, getSpecifSeverice, updateByid } from '../Controllers/Services.js'
const router = express.Router()

router.get('/', getallService)
router.post('/add', addService)
router.get('/:id', getSpecifSeverice)
router.put('/:id', updateByid)
router.delete('/:id', deleteById)
export default router