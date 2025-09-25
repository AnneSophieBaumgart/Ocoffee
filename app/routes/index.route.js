import { Router } from 'express';
import homepage from './homepage.route.js';
import catalogue from './catalogue.route.js';

const router = Router();

router.use(homepage);
router.use(catalogue);

export default router;