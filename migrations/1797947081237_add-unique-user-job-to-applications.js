export const up = (pgm) => {
  pgm.addConstraint(
    'applications',
    'unique_user_id_and_job_id_applications',
    'UNIQUE(user_id, job_id)',
  );
};

export const down = (pgm) => {
  pgm.dropConstraint('applications', 'unique_user_id_and_job_id_applications');
};
