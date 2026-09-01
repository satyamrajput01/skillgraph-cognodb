// server/controllers/career.controller.ts
import { Request, Response, NextFunction } from 'express';
import { careerService } from '../services/career.service';

export async function getAllJobRoles(req: Request, res: Response, next: NextFunction) {
  try {
    const roles = await careerService.getAllJobRoles();
    res.json({
      success: true,
      data: roles
    });
  } catch (error) {
    next(error);
  }
}

export async function getJobRoleById(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const role = await careerService.getJobRoleById(id);
    if (!role) {
      return res.status(404).json({
        success: false,
        error: { code: 'ROLE_NOT_FOUND', message: `Job role with ID ${id} not found.` }
      });
    }
    res.json({
      success: true,
      data: role
    });
  } catch (error) {
    next(error);
  }
}

export async function getCareerRecommendations(req: Request, res: Response, next: NextFunction) {
  try {
    const studentId = (req.params.studentId as string) || (req.query.studentId as string) || (req.params.id as string);

    if (!studentId) {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_REQUEST', message: 'A valid studentId parameter is required.' }
      });
    }

    const recommendations = await careerService.getCareerRecommendations(studentId);
    res.json({
      success: true,
      data: recommendations
    });
  } catch (error) {
    next(error);
  }
}

export async function getSkillGap(req: Request, res: Response, next: NextFunction) {
  try {
    const roleId = (req.params.roleId as string) || (req.params.id as string) || (req.query.roleId as string);
    const studentId = (req.query.studentId as string) || (req.params.studentId as string) || 'STU001';

    if (!roleId) {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_REQUEST', message: 'A valid roleId parameter is required.' }
      });
    }

    const analysis = await careerService.getSkillGapAnalysis(studentId, roleId);
    if (!analysis) {
      return res.status(404).json({
        success: false,
        error: { code: 'ROLE_NOT_FOUND', message: `Job role with ID ${roleId} not found.` }
      });
    }
    res.json({
      success: true,
      data: analysis
    });
  } catch (error) {
    next(error);
  }
}
