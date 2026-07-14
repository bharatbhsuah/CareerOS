const { successResponse } = require('../utils/api-response');

class ModuleController {
  constructor(service, label) {
    this.service = service;
    this.label = label;
  }

  list = async (_req, res, next) => {
    try {
      const data = await this.service.list();
      res.json(successResponse(`${this.label} fetched successfully`, data));
    } catch (error) {
      next(error);
    }
  };

  get = async (req, res, next) => {
    try {
      const data = await this.service.get(req.params.id);
      res.json(successResponse(`${this.label} fetched successfully`, data));
    } catch (error) {
      next(error);
    }
  };
}

module.exports = { ModuleController };
