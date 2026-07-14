const jwt = require('jsonwebtoken');
const { env } = require('../config/environment');
const { User, Role } = require('../models');
const { errorResponse } = require('../utils/api-response');

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';

  if (!token) {
    return res.status(401).json(errorResponse('Authentication required'));
  }

  try {
    const payload = jwt.verify(token, env.jwtSecret);
    const user = await User.findByPk(payload.sub, {
      include: [{ model: Role, as: 'role' }]
    });

    if (!user || !user.is_active) {
      return res.status(401).json(errorResponse('Invalid authentication token'));
    }

    req.user = user;
    return next();
  } catch {
    return res.status(401).json(errorResponse('Invalid authentication token'));
  }
};

module.exports = { authMiddleware };
