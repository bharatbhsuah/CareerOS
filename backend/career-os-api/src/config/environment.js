const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const parseNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseNumber(process.env.PORT, 5050),
  dbStorage:
    process.env.DB_STORAGE ||
    path.resolve(process.cwd(), 'database', 'careeros.sqlite'),
  jwtSecret: process.env.JWT_SECRET || 'development_only_secret_change_me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',
  bcryptSaltRounds: parseNumber(process.env.BCRYPT_SALT_ROUNDS, 10),
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:4200',
  superAdmin: {
    email: process.env.SUPER_ADMIN_EMAIL || 'superadmin@careeros.local',
    passwordHash: process.env.SUPER_ADMIN_PASSWORD_HASH || '',
    firstName: process.env.SUPER_ADMIN_FIRST_NAME || 'CareerOS',
    lastName: process.env.SUPER_ADMIN_LAST_NAME || 'Administrator'
  }
};

module.exports = { env };
