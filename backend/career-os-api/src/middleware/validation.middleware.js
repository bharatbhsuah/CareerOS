const { validationResult } = require('express-validator');
const { errorResponse } = require('../utils/api-response');

const validationMiddleware = (req, res, next) => {
  const result = validationResult(req);

  if (result.isEmpty()) {
    return next();
  }

  return res.status(422).json(
    errorResponse(
      'Validation failed',
      result.array().map((item) => ({
        field: item.path,
        message: item.msg
      }))
    )
  );
};

module.exports = { validationMiddleware };
