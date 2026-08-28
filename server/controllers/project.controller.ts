// server/controllers/project.controller.ts
import { Request, Response, NextFunction } from 'express';
import { projectService } from '../services/project.service';

export async function getAllProjects(req: Request, res: Response, next: NextFunction) {
  try {
    const projects = await projectService.getAllProjects();
    res.json({
      success: true,
      data: projects
    });
  } catch (error) {
    next(error);
  }
}

export async function getProjectById(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const project = await projectService.getProjectById(id);
    if (!project) {
      return res.status(404).json({
        success: false,
        error: { code: 'PROJECT_NOT_FOUND', message: `Project with ID ${id} not found.` }
      });
    }
    res.json({
      success: true,
      data: project
    });
  } catch (error) {
    next(error);
  }
}
