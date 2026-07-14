const bcrypt = require('bcryptjs');
const { env } = require('../config/environment');
const { DEFAULT_PERMISSIONS, DEFAULT_ROLES } = require('../constants/app.constants');
const {
  Permission,
  Role,
  User,
  UserProfile
} = require('../models');

const seedDefaults = async () => {
  for (const role of DEFAULT_ROLES) {
    await Role.findOrCreate({
      where: { code: role.code },
      defaults: role
    });
  }

  for (const permission of DEFAULT_PERMISSIONS) {
    await Permission.findOrCreate({
      where: { code: permission.code },
      defaults: permission
    });
  }

  const superAdminRole = await Role.findOne({
    where: { code: 'SUPER_ADMIN' }
  });

  if (!superAdminRole) {
    return;
  }

  const existingSuperAdmin = await User.findOne({
    where: { email: env.superAdmin.email.toLowerCase() }
  });

  if (existingSuperAdmin || !env.superAdmin.passwordHash) {
    return;
  }

  const user = await User.create({
    first_name: env.superAdmin.firstName,
    last_name: env.superAdmin.lastName,
    email: env.superAdmin.email.toLowerCase(),
    password_hash: env.superAdmin.passwordHash.startsWith('$2')
      ? env.superAdmin.passwordHash
      : await bcrypt.hash(env.superAdmin.passwordHash, env.bcryptSaltRounds),
    role_id: superAdminRole.id,
    email_verified: true
  });

  await UserProfile.create({
    user_id: user.id,
    headline: 'Platform owner'
  });
};

module.exports = { seedDefaults };
