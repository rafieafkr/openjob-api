import { jobRepository } from './repository.js';

export const createJob = async (req, res, next) => {
  try {
    const id = await jobRepository.createJob({
      ...req.body,
      owner: req.user.id,
    });
    return res.status(201).json({
      status: 'success',
      message: 'Lowongan berhasil ditambahkan',
      data: { id },
    });
  } catch (err) {
    return next(err);
  }
};

export const getJobs = async (req, res, next) => {
  try {
    const { title, 'company-name': companyName } = req.query;
    const jobs = await jobRepository.getJobs({ title, companyName });
    return res.status(200).json({
      status: 'success',
      data: { jobs },
    });
  } catch (err) {
    return next(err);
  }
};

export const getJobsByCompanyId = async (req, res, next) => {
  try {
    const jobs = await jobRepository.getJobsByCompanyId(req.params.companyId);
    return res.status(200).json({
      status: 'success',
      data: { jobs },
    });
  } catch (err) {
    return next(err);
  }
};

export const getJobsByCategoryId = async (req, res, next) => {
  try {
    const jobs = await jobRepository.getJobsByCategoryId(req.params.categoryId);
    return res.status(200).json({
      status: 'success',
      data: { jobs },
    });
  } catch (err) {
    return next(err);
  }
};

export const getJobById = async (req, res, next) => {
  try {
    const job = await jobRepository.getJobById(req.params.id);
    return res.status(200).json({
      status: 'success',
      data: job,
    });
  } catch (err) {
    return next(err);
  }
};

export const updateJobById = async (req, res, next) => {
  try {
    await jobRepository.updateJobById(req.params.id, req.body);
    return res.status(200).json({
      status: 'success',
      message: 'Lowongan berhasil diperbarui',
    });
  } catch (err) {
    return next(err);
  }
};

export const deleteJobById = async (req, res, next) => {
  try {
    await jobRepository.deleteJobById(req.params.id);
    return res.status(200).json({
      status: 'success',
      message: 'Lowongan berhasil dihapus',
    });
  } catch (err) {
    return next(err);
  }
};
