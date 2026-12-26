import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectMongoDB } from './db/connectMongoDB.js';
import { logger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import notesRouters from './routes/notesRouters.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use(logger);

app.use(notesRouters);

app.use(notFoundHandler);

app.use(errorHandler);

await connectMongoDB();

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
