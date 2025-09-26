import { Router } from 'express';
import histoireController from '../controllers/histoire.controller.js';

const histoireRouter = Router();

histoireRouter.get('/histoire', histoireController.history);

export default histoireRouter;