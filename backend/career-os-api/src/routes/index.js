const { Router } = require('express');
const { API_PREFIX } = require('../constants/app.constants');
const {
  Role,
  Permission,
  User,
  UserProfile,
  CareerAssessment,
  CareerRoadmap,
  Skill,
  LearningPath,
  Job,
  Resume,
  InterviewQuestion,
  CareerGoal,
  Notification,
  Organization
} = require('../models');
const { authRouter } = require('./auth.routes');
const { ModuleRepository } = require('../repositories/module.repository');
const { ModuleService } = require('../services/module.service');
const { ModuleController } = require('../controllers/module.controller');
const { createModuleRouter } = require('./module.routes');
const { successResponse } = require('../utils/api-response');

const buildModuleRouter = (model, label) => {
  const repository = new ModuleRepository(model);
  const service = new ModuleService(repository, label);
  const controller = new ModuleController(service, label);
  return createModuleRouter(controller);
};

const apiRouter = Router();

apiRouter.get('/health', (_req, res) => {
  res.json(
    successResponse('CareerOS API is running', {
      service: 'CareerOS API',
      uptime: process.uptime()
    })
  );
});

apiRouter.use('/auth', authRouter);
apiRouter.use('/users', buildModuleRouter(User, 'Users'));
apiRouter.use('/roles', buildModuleRouter(Role, 'Roles'));
apiRouter.use('/permissions', buildModuleRouter(Permission, 'Permissions'));
apiRouter.use('/profiles', buildModuleRouter(UserProfile, 'Profiles'));
apiRouter.use(
  '/career-assessments',
  buildModuleRouter(CareerAssessment, 'Career assessments')
);
apiRouter.use('/career-roadmaps', buildModuleRouter(CareerRoadmap, 'Career roadmaps'));
apiRouter.use('/skills', buildModuleRouter(Skill, 'Skills'));
apiRouter.use('/learning-paths', buildModuleRouter(LearningPath, 'Learning paths'));
apiRouter.use('/jobs', buildModuleRouter(Job, 'Jobs'));
apiRouter.use('/resumes', buildModuleRouter(Resume, 'Resumes'));
apiRouter.use('/interviews', buildModuleRouter(InterviewQuestion, 'Interviews'));
apiRouter.use('/goals', buildModuleRouter(CareerGoal, 'Goals'));
apiRouter.use('/notifications', buildModuleRouter(Notification, 'Notifications'));
apiRouter.use('/settings', buildModuleRouter(Role, 'Settings'));
apiRouter.use('/organizations', buildModuleRouter(Organization, 'Organizations'));
apiRouter.use('/subscriptions', buildModuleRouter(Organization, 'Subscriptions'));

const rootRouter = Router();
rootRouter.use(API_PREFIX, apiRouter);

module.exports = { rootRouter };
