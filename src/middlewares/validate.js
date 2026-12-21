import { InvariantError } from '../exceptions/index.js';

export const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body);

  if (error) {
    return next(new InvariantError(error.message));
  }

  req.body = value;
  return next();
};
