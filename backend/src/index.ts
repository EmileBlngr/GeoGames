import express, { Application } from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './config/swagger.json';
import { authRoutes } from './api/routes/routes';
import cors from 'cors';
import opn from 'opn';

const app: Application = express();

const corsOptions = {
  origin: 'http://localhost:3000', // frontend url
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // authorized methods
  allowedHeaders: ['Content-Type', 'Authorization'], // headers autorized
};

app.use(cors(corsOptions));
app.use(express.json());
// Swagger setup
app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
// Routes
app.use('/auth', authRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Swagger Docs available at http://localhost:${PORT}/swagger`);
  opn(`http://localhost:${PORT}/swagger`);
});
