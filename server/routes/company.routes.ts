// server/routes/company.routes.ts
import { Router } from 'express';
import { getAllCompanies, getCompanyById } from '../controllers/company.controller';

const router = Router();

router.get('/', getAllCompanies);
router.get('/:id', getCompanyById);

export default router;
