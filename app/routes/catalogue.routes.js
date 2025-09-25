import { Router } from 'express';
import catalogueController from '../controllers/catalogue.controller.js';

const catalogueRouter = Router();

catalogueRouter.get('/catalogue', catalogueController.listCoffee);

export default catalogueRouter;