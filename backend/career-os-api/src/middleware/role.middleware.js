const { errorResponse } = require('../utils/api-response');

const roleMiddleware = (...allowedCodes) => (req, res, next) => {
  const roleCode = req.user?.role?.code;

  if (!roleCode || !allowedCodes.includes(roleCode)) {
    return res.status(403).json(errorResponse('You do not have permission'));
  }

  return next();
};

module.exports = { roleMiddleware };
