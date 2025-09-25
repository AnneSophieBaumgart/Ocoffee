import { Router } from 'express';
import homepageController from '../controllers/homepage.controller.js';

const homepageRouter = Router();

homepageRouter.get('/', homepageController.listCoffee);

export default homepageRouter;