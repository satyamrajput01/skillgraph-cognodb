// server/controllers/student.controller.ts
import { Request, Response, NextFunction } from 'express';
import { studentService } from '../services/student.service';

export async function getAllStudents(req: Request, res: Response, next: NextFunction) {
  try {
    const students = await studentService.getAllStudents();
    res.json({
      success: true,
      data: students
    });
  } catch (error) {
    next(error);
  }
}

export async function getStudentById(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const student = await studentService.getStudentById(id);
    if (!student) {
      return res.status(404).json({
        success: false,
        error: { code: 'STUDENT_NOT_FOUND', message: `Student with ID ${id} not found.` }
      });
    }
    res.json({
      success: true,
      data: student
    });
  } catch (error) {
    next(error);
  }
}

export async function getStudentSkills(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const skills = await studentService.getStudentSkills(id);
    res.json({
      success: true,
      data: skills
    });
  } catch (error) {
    next(error);
  }
}

export async function getStudentProjects(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const projects = await studentService.getStudentProjects(id);
    res.json({
      success: true,
      data: projects
    });
  } catch (error) {
    next(error);
  }
}
