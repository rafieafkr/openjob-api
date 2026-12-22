import { companyRepository } from './repository.js';
import { cacheService } from '../redis/cache-service.js';

export const createCompany = async (req, res, next) => {
  try {
    const id = await companyRepository.createCompany({
      ...req.body,
      owner: req.user.id,
    });
    await cacheService.delete(`companies:${id}`);
    return res.status(201).json({
      status: 'success',
      message: 'Perusahaan berhasil ditambahkan',
      data: { id },
    });
  } catch (err) {
    return next(err);
  }
};

export const getCompanies = async (req, res, next) => {
  try {
    const companies = await companyRepository.getCompanies();
    return res.status(200).json({
      status: 'success',
      data: { companies },
    });
  } catch (err) {
    return next(err);
  }
};

export const getCompanyById = async (req, res, next) => {
  try {
    const cacheKey = `companies:${req.params.id}`;

    try {
      const cached = await cacheService.get(cacheKey);
      res.setHeader('X-Data-Source', 'cache');
      return res.status(200).json({
        status: 'success',
        data: JSON.parse(cached),
      });
    } catch {
      const company = await companyRepository.getCompanyById(req.params.id);
      await cacheService.set(cacheKey, JSON.stringify(company));
      res.setHeader('X-Data-Source', 'database');
      return res.status(200).json({
        status: 'success',
        data: company,
      });
    }
  } catch (err) {
    return next(err);
  }
};

export const updateCompanyById = async (req, res, next) => {
  try {
    await companyRepository.updateCompanyById(req.params.id, req.body);
    await cacheService.delete(`companies:${req.params.id}`);
    return res.status(200).json({
      status: 'success',
      message: 'Perusahaan berhasil diperbarui',
    });
  } catch (err) {
    return next(err);
  }
};

export const deleteCompanyById = async (req, res, next) => {
  try {
    await companyRepository.deleteCompanyById(req.params.id);
    await cacheService.delete(`companies:${req.params.id}`);
    return res.status(200).json({
      status: 'success',
      message: 'Perusahaan berhasil dihapus',
    });
  } catch (err) {
    return next(err);
  }
};
