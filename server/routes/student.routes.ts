// server/routes/student.routes.ts
import { Router } from 'express';
import {
  getAllStudents,
  getStudentById,
  getStudentSkills,
  getStudentProjects
} from '../controllers/student.controller';

const router = Router();

router.get('/', getAllStudents);
router.get('/:id', getStudentById);
router.get('/:id/skills', getStudentSkills);
router.get('/:id/projects', getStudentProjects);

export default router;
