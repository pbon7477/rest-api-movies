import express from 'express';
const app = express();
app.disable('x-powered-by');
app.use(express.json());

import MovieRouter from './routes/MovieRoutes.js';

app.use('/movies', MovieRouter);


const PORT = process.env.PORT || 3000; 
app.listen(3000, ()=>console.log(`//app 05\nServidor express corriendo en: http://localhost:${PORT}`));