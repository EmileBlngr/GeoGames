import express, { Application } from 'express';
import userRoutes from '../api/routes/userRoutes';

const app: Application = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);

export default app;
