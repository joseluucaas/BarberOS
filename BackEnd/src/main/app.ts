import express from 'express';
import helmet from 'helmet';
import routes from './routes.js';
import { requestIdMiddleware } from '../presentation/middlewares/requestId.js';
import { errorHandler } from '../presentation/middlewares/errorHandler.js';

const app = express();

app.use(helmet());
app.use(requestIdMiddleware);
app.use(express.json());
app.use(routes);
app.use(errorHandler);

app.get('/', (_req, res) => {
  res.send('Servidor está funcionando!');
});


export default app; 