import express from 'express'
import { addExp, deleteExp, getAllExperience, getExpByid, updateExp } from '../Controllers/Experience.js'

const router = express.Router()

router.get('/', getAllExperience)
router.post('/add', addExp)
router.get('/:id', getExpByid)
router.put('/:id', updateExp)
router.delete('/:id', deleteExp)

export default router