// server/controllers/graph.controller.ts
import { Request, Response, NextFunction } from 'express';
import { graphService } from '../services/graph.service';

export async function getGlobalStats(req: Request, res: Response, next: NextFunction) {
  try {
    const stats = await graphService.getGlobalStats();
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
}

export async function getStudentGraph(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const graph = await graphService.getNeighborhood('Student', id);
    res.json({
      success: true,
      data: graph
    });
  } catch (error) {
    next(error);
  }
}

export async function getSkillGraph(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const graph = await graphService.getNeighborhood('Skill', id);
    res.json({
      success: true,
      data: graph
    });
  } catch (error) {
    next(error);
  }
}

export async function getRoleGraph(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const graph = await graphService.getNeighborhood('JobRole', id);
    res.json({
      success: true,
      data: graph
    });
  } catch (error) {
    next(error);
  }
}

export async function getProjectGraph(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const graph = await graphService.getNeighborhood('Project', id);
    res.json({
      success: true,
      data: graph
    });
  } catch (error) {
    next(error);
  }
}

export async function getCompanyGraph(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const graph = await graphService.getNeighborhood('Company', id);
    res.json({
      success: true,
      data: graph
    });
  } catch (error) {
    next(error);
  }
}

export async function getGlobalGraph(req: Request, res: Response, next: NextFunction) {
  try {
    const graph = await graphService.getNeighborhood('Global');
    res.json({
      success: true,
      data: graph
    });
  } catch (error) {
    next(error);
  }
}
