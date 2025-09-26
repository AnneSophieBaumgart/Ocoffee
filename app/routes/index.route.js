import { Router } from 'express';
import homepage from './homepage.route.js';
import catalogue from './catalogue.route.js';
import article from './article.route.js';

const router = Router();

router.use(homepage);
router.use(catalogue);
router.use(article);

export default router;