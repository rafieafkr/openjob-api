import { applicationRepository } from './repository.js';
import { cacheService } from '../redis/cache-service.js';
import { producerService } from '../rabbitmq/producer-service.js';

export const createApplication = async (req, res, next) => {
  try {
    const userId = req.body.user_id || req.user.id;
    const application = await applicationRepository.createApplication({
      user_id: userId,
      job_id: req.body.job_id,
      status: req.body.status,
    });
    await cacheService.delete(`applications:user:${application.user_id}`);
    await cacheService.delete(`applications:job:${application.job_id}`);
    await producerService.sendMessage(
      'application:notifications',
      JSON.stringify({ application_id: application.id }),
    );
    return res.status(201).json({
      status: 'success',
      message: 'Lamaran berhasil dikirim',
      data: application,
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
    const cacheKey = `applications:${req.params.id}`;

    try {
      const cached = await cacheService.get(cacheKey);
      res.setHeader('X-Data-Source', 'cache');
      return res.status(200).json({
        status: 'success',
        data: JSON.parse(cached),
      });
    } catch {
      const application = await applicationRepository.getApplicationById(req.params.id);
      await cacheService.set(cacheKey, JSON.stringify(application));
      res.setHeader('X-Data-Source', 'database');
      return res.status(200).json({
        status: 'success',
        data: application,
      });
    }
  } catch (err) {
    return next(err);
  }
};

export const getApplicationsByUserId = async (req, res, next) => {
  try {
    const cacheKey = `applications:user:${req.params.userId}`;

    try {
      const cached = await cacheService.get(cacheKey);
      res.setHeader('X-Data-Source', 'cache');
      return res.status(200).json({
        status: 'success',
        data: { applications: JSON.parse(cached) },
      });
    } catch {
      const applications = await applicationRepository.getApplicationsByUserId(req.params.userId);
      await cacheService.set(cacheKey, JSON.stringify(applications));
      res.setHeader('X-Data-Source', 'database');
      return res.status(200).json({
        status: 'success',
        data: { applications },
      });
    }
  } catch (err) {
    return next(err);
  }
};

export const getApplicationsByJobId = async (req, res, next) => {
  try {
    const cacheKey = `applications:job:${req.params.jobId}`;

    try {
      const cached = await cacheService.get(cacheKey);
      res.setHeader('X-Data-Source', 'cache');
      return res.status(200).json({
        status: 'success',
        data: { applications: JSON.parse(cached) },
      });
    } catch {
      const applications = await applicationRepository.getApplicationsByJobId(req.params.jobId);
      await cacheService.set(cacheKey, JSON.stringify(applications));
      res.setHeader('X-Data-Source', 'database');
      return res.status(200).json({
        status: 'success',
        data: { applications },
      });
    }
  } catch (err) {
    return next(err);
  }
};

export const updateApplicationStatus = async (req, res, next) => {
  try {
    const updated = await applicationRepository.updateApplicationStatus(
      req.params.id,
      req.body.status,
    );
    await cacheService.delete(`applications:${updated.id}`);
    await cacheService.delete(`applications:user:${updated.user_id}`);
    await cacheService.delete(`applications:job:${updated.job_id}`);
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
    const deleted = await applicationRepository.deleteApplicationById(req.params.id);
    await cacheService.delete(`applications:${deleted.id}`);
    await cacheService.delete(`applications:user:${deleted.user_id}`);
    await cacheService.delete(`applications:job:${deleted.job_id}`);
    return res.status(200).json({
      status: 'success',
      message: 'Lamaran berhasil dihapus',
    });
  } catch (err) {
    return next(err);
  }
};
