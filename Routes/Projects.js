import express from 'express'
import { addProject, deleteProject, getAllProjects, getProjectByid, updateProject } from '../Controllers/Projects.js'

const router = express.Router()

router.get('/', getAllProjects)
router.post('/add', addProject)
router.get('/:id', getProjectByid)
router.put('/:id', updateProject)
router.delete('/:id', deleteProject)

export default router