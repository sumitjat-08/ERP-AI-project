import { Router } from 'express';
import * as c from './auth.controller.js';
import { authenticate } from '../../middleware/authenticate.js';
const router = Router();


router.post('/setup', c.setup);
router.post('/login', c.login);

router.get('/me', authenticate, c.me);
export const path = '/auth';

export default router; 