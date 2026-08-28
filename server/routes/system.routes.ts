// server/routes/system.routes.ts
import { Router } from 'express';
import { getHealth, retryConnection, triggerSeed } from '../controllers/system.controller';

const router = Router();

router.get('/health', getHealth);
router.get('/status', getHealth);
router.get('/system/status', getHealth);
router.post('/retry-connection', retryConnection);
router.post('/seed', triggerSeed);

export default router;
