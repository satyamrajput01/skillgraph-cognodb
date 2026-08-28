// server/controllers/company.controller.ts
import { Request, Response, NextFunction } from 'express';
import { companyService } from '../services/company.service';

export async function getAllCompanies(req: Request, res: Response, next: NextFunction) {
  try {
    const companies = await companyService.getAllCompanies();
    res.json({
      success: true,
      data: companies
    });
  } catch (error) {
    next(error);
  }
}

export async function getCompanyById(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const company = await companyService.getCompanyById(id);
    if (!company) {
      return res.status(404).json({
        success: false,
        error: { code: 'COMPANY_NOT_FOUND', message: `Company with ID ${id} not found.` }
      });
    }
    res.json({
      success: true,
      data: company
    });
  } catch (error) {
    next(error);
  }
}

export async function getStudentCompanies(req: Request, res: Response, next: NextFunction) {
  try {
    const { studentId } = req.params;
    const companies = await companyService.getStudentMatchingCompanies(studentId);
    res.json({
      success: true,
      data: companies
    });
  } catch (error) {
    next(error);
  }
}
