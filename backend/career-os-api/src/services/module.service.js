const { AppError } = require('../utils/app-error');

class ModuleService {
  constructor(repository, moduleName) {
    this.repository = repository;
    this.moduleName = moduleName;
  }

  list() {
    return this.repository.findAll({
      limit: 25,
      order: [['created_at', 'DESC']]
    });
  }

  async get(id) {
    const item = await this.repository.findById(id);

    if (!item) {
      throw new AppError(`${this.moduleName} record not found`, 404);
    }

    return item;
  }
}

module.exports = { ModuleService };
