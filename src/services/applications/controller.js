import { applicationRepository } from './repository.js';

export const createApplication = async (req, res, next) => {
  try {
    const userId = req.body.user_id || req.user.id;
    const id = await applicationRepository.createApplication({
      user_id: userId,
      job_id: req.body.job_id,
      status: req.body.status,
    });
    return res.status(201).json({
      status: 'success',
      message: 'Lamaran berhasil dikirim',
      data: { id },
    });
  } catch (err) {
    return next(err);
  }
};

export const getApplications = async (req, res, next) => {
  try {
    const applications = await applicationRepository.getApplications();
    return res.status(200).json({
      status: 'success',
      data: { applications },
    });
  } catch (err) {
    return next(err);
  }
};

export const getApplicationById = async (req, res, next) => {
  try {
    const application = await applicationRepository.getApplicationById(req.params.id);
    return res.status(200).json({
      status: 'success',
      data: application,
    });
  } catch (err) {
    return next(err);
  }
};

export const getApplicationsByUserId = async (req, res, next) => {
  try {
    const applications = await applicationRepository.getApplicationsByUserId(req.params.userId);
    return res.status(200).json({
      status: 'success',
      data: { applications },
    });
  } catch (err) {
    return next(err);
  }
};

export const getApplicationsByJobId = async (req, res, next) => {
  try {
    const applications = await applicationRepository.getApplicationsByJobId(req.params.jobId);
    return res.status(200).json({
      status: 'success',
      data: { applications },
    });
  } catch (err) {
    return next(err);
  }
};

export const updateApplicationStatus = async (req, res, next) => {
  try {
    await applicationRepository.updateApplicationStatus(req.params.id, req.body.status);
    return res.status(200).json({
      status: 'success',
      message: 'Status lamaran berhasil diperbarui',
    });
  } catch (err) {
    return next(err);
  }
};

export const deleteApplicationById = async (req, res, next) => {
  try {
    await applicationRepository.deleteApplicationById(req.params.id);
    return res.status(200).json({
      status: 'success',
      message: 'Lamaran berhasil dihapus',
    });
  } catch (err) {
    return next(err);
  }
};
