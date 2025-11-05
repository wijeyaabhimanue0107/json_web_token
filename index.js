import express, { json } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieparser from 'cookie-parser';
import {dirname, join} from 'path';
import { fileURLToPath } from 'url';
import userRoutes from './routes/user-routes.js';
import authRoutes from './routes/auth-routes.js';

dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;
const corsOption = {credentials:true, origin: process.env.URL || '*'};

app.use(cors(corsOption));
app.use(json());
app.use(cookieparser());
app.use('/',express.static(join(__dirname, 'public')));
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});