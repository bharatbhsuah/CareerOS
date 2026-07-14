const { BaseRepository } = require('./base.repository');
const { Role, User, UserProfile } = require('../models');

class AuthRepository extends BaseRepository {
  constructor() {
    super(User);
  }

  findByEmail(email) {
    return this.model.findOne({
      where: { email: email.toLowerCase() },
      include: [
        { model: Role, as: 'role' },
        { model: UserProfile, as: 'profile' }
      ]
    });
  }

  findUserById(id) {
    return this.model.findByPk(id, {
      include: [
        { model: Role, as: 'role' },
        { model: UserProfile, as: 'profile' }
      ]
    });
  }
}

module.exports = { AuthRepository };
