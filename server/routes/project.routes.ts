// server/routes/project.routes.ts
import { Router } from 'express';
import { getAllProjects, getProjectById } from '../controllers/project.controller';

const router = Router();

router.get('/', getAllProjects);
router.get('/:id', getProjectById);

export default router;
