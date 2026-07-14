class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  findAll(options = {}) {
    return this.model.findAll(options);
  }

  findById(id, options = {}) {
    return this.model.findByPk(id, options);
  }

  create(payload) {
    return this.model.create(payload);
  }

  update(instance, payload) {
    return instance.update(payload);
  }
}

module.exports = { BaseRepository };
