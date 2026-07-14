const API_PREFIX = '/api';

const DEFAULT_ROLES = [
  { name: 'Super Admin', code: 'SUPER_ADMIN', description: 'Full system access' },
  { name: 'Admin', code: 'ADMIN', description: 'Platform administrator' },
  {
    name: 'Organization Admin',
    code: 'ORG_ADMIN',
    description: 'Organization manager'
  },
  { name: 'College Admin', code: 'COLLEGE_ADMIN', description: 'College manager' },
  { name: 'Student', code: 'STUDENT', description: 'Student account' },
  {
    name: 'Professional',
    code: 'PROFESSIONAL',
    description: 'Working professional account'
  },
  {
    name: 'Career Counsellor',
    code: 'CAREER_COUNSELLOR',
    description: 'Career guidance specialist'
  }
];

const DEFAULT_PERMISSIONS = [
  { name: 'Manage Users', code: 'USERS_MANAGE', module: 'users' },
  { name: 'Manage Roles', code: 'ROLES_MANAGE', module: 'roles' },
  { name: 'Manage Settings', code: 'SETTINGS_MANAGE', module: 'settings' },
  { name: 'View Dashboard', code: 'DASHBOARD_VIEW', module: 'dashboard' }
];

module.exports = {
  API_PREFIX,
  DEFAULT_ROLES,
  DEFAULT_PERMISSIONS
};
