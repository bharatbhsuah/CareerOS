const { Router } = require('express');
const { authMiddleware } = require('../middleware/auth.middleware');

const createModuleRouter = (controller) => {
  const router = Router();

  router.get('/', authMiddleware, controller.list);
  router.get('/:id', authMiddleware, controller.get);

  return router;
};

module.exports = { createModuleRouter };
