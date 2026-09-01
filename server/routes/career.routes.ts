// server/routes/career.routes.ts
import { Router } from 'express';
import {
  getAllJobRoles,
  getJobRoleById,
  getCareerRecommendations,
  getSkillGap
} from '../controllers/career.controller';
import { getStudentCompanies } from '../controllers/company.controller';

const router = Router();

router.get('/roles', getAllJobRoles);
router.get('/roles/:id', getJobRoleById);
router.get('/role/:id', getJobRoleById);
router.get('/roles/:id/skill-gap', getSkillGap);
router.get('/skill-gap/:roleId', getSkillGap);
router.get('/recommendations/:studentId', getCareerRecommendations);
router.get('/:studentId/recommendations', getCareerRecommendations);
router.get('/:studentId/companies', getStudentCompanies);
router.get('/companies/:studentId', getStudentCompanies);

export default router;
