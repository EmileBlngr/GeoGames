import express, { Application } from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './config/swagger.json';
import cors from 'cors';
import opn from 'opn';
import connectDB from './config/db';
import userRouter from './api/controllers/UserController';
import authRouter from './api/controllers/AuthentificationController';
import quizRouter from './api/controllers/QuizController';

const app: Application = express();

const corsOptions = {
  origin: 'http://localhost:3000', // frontend url
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // authorized methods
  allowedHeaders: ['Content-Type', 'Authorization'], // headers autorized
};
app.use(cors(corsOptions));
app.use(express.json());
// Connect to MongoDB
connectDB();
// Swagger setup
app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
// Routes
app.use('/auth', authRouter);
app.use('/user', userRouter);
app.use('/quizzes', quizRouter);


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Swagger Docs available at http://localhost:${PORT}/swagger`);
  // opn(`http://localhost:${PORT}/swagger`);
});
