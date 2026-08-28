// src/App.tsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StudentProvider } from './context/StudentContext';
import { DatabaseProvider } from './context/DatabaseContext';
import { Layout } from './components/layout/Layout';

import { DashboardPage } from './pages/DashboardPage';
import { CareerExplorerPage } from './pages/CareerExplorerPage';
import { SkillGapPage } from './pages/SkillGapPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { CompaniesPage } from './pages/CompaniesPage';
import { GraphExplorerPage } from './pages/GraphExplorerPage';
import { CypherQueriesPage } from './pages/CypherQueriesPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <DatabaseProvider>
      <StudentProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<DashboardPage />} />
              <Route path="career-explorer" element={<CareerExplorerPage />} />
              <Route path="skill-gap" element={<SkillGapPage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="projects/:id" element={<ProjectDetailPage />} />
              <Route path="companies" element={<CompaniesPage />} />
              <Route path="graph" element={<GraphExplorerPage />} />
              <Route path="cypher-lab" element={<CypherQueriesPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="404" element={<NotFoundPage />} />
              <Route path="*" element={<Navigate to="/404" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </StudentProvider>
    </DatabaseProvider>
  );
}
