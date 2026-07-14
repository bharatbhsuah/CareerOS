const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { env } = require('../config/environment');
const { Role, UserProfile } = require('../models');
const { AuthRepository } = require('../repositories/auth.repository');
const { AppError } = require('../utils/app-error');

class AuthService {
  constructor() {
    this.authRepository = new AuthRepository();
  }

  signToken(user) {
    return jwt.sign(
      {
        sub: user.id,
        role: user.role?.code
      },
      env.jwtSecret,
      { expiresIn: env.jwtExpiresIn }
    );
  }

  sanitizeUser(user) {
    return {
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      mobile: user.mobile,
      profile_image: user.profile_image,
      is_active: user.is_active,
      email_verified: user.email_verified,
      last_login_at: user.last_login_at,
      role: user.role
        ? {
            id: user.role.id,
            name: user.role.name,
            code: user.role.code
          }
        : null,
      profile: user.profile || null
    };
  }

  async register(payload) {
    const existingUser = await this.authRepository.findByEmail(payload.email);

    if (existingUser) {
      throw new AppError('A user with this email already exists', 409);
    }

    const studentRole =
      (await Role.findOne({ where: { code: 'STUDENT' } })) ||
      (await Role.findOne({ where: { code: 'PROFESSIONAL' } }));

    if (!studentRole) {
      throw new AppError('Default role configuration is missing', 500);
    }

    const password_hash = await bcrypt.hash(
      payload.password,
      env.bcryptSaltRounds
    );

    const user = await this.authRepository.create({
      first_name: payload.first_name,
      last_name: payload.last_name,
      email: payload.email.toLowerCase(),
      mobile: payload.mobile || null,
      password_hash,
      role_id: studentRole.id,
      organization_id: payload.organization_id || null
    });

    await UserProfile.create({
      user_id: user.id,
      headline: payload.headline || 'CareerOS member'
    });

    const createdUser = await this.authRepository.findUserById(user.id);
    const token = this.signToken(createdUser);

    return {
      token,
      user: this.sanitizeUser(createdUser)
    };
  }

  async login(payload) {
    const user = await this.authRepository.findByEmail(payload.email);

    if (!user) {
      throw new AppError('Invalid email or password', 401);
    }

    const passwordMatches = await bcrypt.compare(
      payload.password,
      user.password_hash
    );

    if (!passwordMatches) {
      throw new AppError('Invalid email or password', 401);
    }

    await user.update({ last_login_at: new Date() });

    const refreshedUser = await this.authRepository.findUserById(user.id);

    return {
      token: this.signToken(refreshedUser),
      user: this.sanitizeUser(refreshedUser)
    };
  }

  async refreshToken(userId) {
    const user = await this.authRepository.findUserById(userId);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    return {
      token: this.signToken(user),
      user: this.sanitizeUser(user)
    };
  }

  async me(userId) {
    const user = await this.authRepository.findUserById(userId);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    return this.sanitizeUser(user);
  }

  async forgotPassword(payload) {
    const user = await this.authRepository.findByEmail(payload.email);

    return {
      email: payload.email.toLowerCase(),
      user_exists: Boolean(user),
      next_step: 'Implement email delivery provider to send reset links.'
    };
  }

  async resetPassword(payload) {
    const user = await this.authRepository.findByEmail(payload.email);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    const password_hash = await bcrypt.hash(
      payload.new_password,
      env.bcryptSaltRounds
    );

    await user.update({ password_hash });

    return {
      email: user.email
    };
  }
}

module.exports = { AuthService };
