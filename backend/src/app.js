import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';

import projectsRouter from './routes/projects.js';
import experiencesRouter from './routes/experiences.js';
import aboutRouter from './routes/about.js';
import contactRouter from './routes/contact.js';
import authRouter from './routes/auth.js';
import uploadsRouter from './routes/uploads.js';

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// simple request timing logger (helps diagnose slow endpoints)
app.use((req, res, next) => {
	const start = Date.now();
	res.once('finish', () => {
		const ms = Date.now() - start;
		console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms}ms)`);
	});
	next();
});

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
app.use(limiter);

// static uploads (for local usage)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use('/api/projects', projectsRouter);
app.use('/api/experiences', experiencesRouter);
app.use('/api/about', aboutRouter);
app.use('/api/contact', contactRouter);
app.use('/api/admin', authRouter);
app.use('/api/uploads', uploadsRouter);

// health
app.get('/health', (req, res) => res.json({ ok: true }));

export default app;
