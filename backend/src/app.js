
import express from 'express';
import morgan from 'morgan';

import chatRoutes from './modules/chat/chat.routes.js';


const app = express();

// Middleware
app.use(morgan('dev'));
app.use(express.json());


app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

// Routes
app.use('/api/chat', chatRoutes);

export default app;
