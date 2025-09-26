import { Router } from 'express';
import articleController from '../controllers/article.controller.js';

const articleRouter = Router();

articleRouter.get('/article/:id', articleController.detailCoffee);

export default articleRouter;