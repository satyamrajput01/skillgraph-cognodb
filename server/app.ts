// server/app.ts
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import studentRoutes from './routes/student.routes';
import careerRoutes from './routes/career.routes';
import projectRoutes from './routes/project.routes';
import companyRoutes from './routes/company.routes';
import graphRoutes from './routes/graph.routes';
import systemRoutes from './routes/system.routes';
import { errorHandler } from './middleware/errorHandler';

export function createApp() {
  const app = express();

  // Security & Cross-Origin Middleware (Configured for iframe preview embedding)
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
      crossOriginOpenerPolicy: false,
      crossOriginResourcePolicy: false,
      frameguard: false,
      originAgentCluster: false
    })
  );

  app.use(
    cors({
      origin: '*',
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
    })
  );
  app.use(express.json());
  app.use(morgan('dev'));

  // REST API Routes
  app.use('/api', systemRoutes);
  app.use('/api/system', systemRoutes);
  app.use('/api/students', studentRoutes);
  app.use('/api/careers', careerRoutes);
  app.use('/api/projects', projectRoutes);
  app.use('/api/companies', companyRoutes);
  app.use('/api/graph', graphRoutes);

  // Global Error Handler
  app.use(errorHandler);

  return app;
}
