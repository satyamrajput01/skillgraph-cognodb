// server/routes/graph.routes.ts
import { Router } from 'express';
import {
  getGlobalStats,
  getStudentGraph,
  getSkillGraph,
  getRoleGraph,
  getProjectGraph,
  getCompanyGraph,
  getGlobalGraph
} from '../controllers/graph.controller';

const router = Router();

router.get('/stats', getGlobalStats);
router.get('/global', getGlobalGraph);
router.get('/student/:id', getStudentGraph);
router.get('/skill/:id', getSkillGraph);
router.get('/role/:id', getRoleGraph);
router.get('/project/:id', getProjectGraph);
router.get('/company/:id', getCompanyGraph);

export default router;
