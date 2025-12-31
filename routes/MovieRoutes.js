import {Router} from 'express';
const MovieRouter = Router();

import MovieController from '../Controllers/MovieController.js';


MovieRouter.get('/', MovieController.getAll);

MovieRouter.get('/:id', MovieController.getById);

MovieRouter.post('/', MovieController.create);

MovieRouter.patch('/', MovieController.update);

MovieRouter.delete('/',MovieController.delete);




export default MovieRouter;