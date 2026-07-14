const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const timestamps = {
  createdAt: 'created_at',
  updatedAt: 'updated_at'
};

const Role = sequelize.define(
  'Role',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    name: { type: DataTypes.STRING, allowNull: false },
    code: { type: DataTypes.STRING, allowNull: false, unique: true },
    description: { type: DataTypes.TEXT },
    is_active: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
  },
  { tableName: 'roles', underscored: true, timestamps: true, ...timestamps }
);

const Permission = sequelize.define(
  'Permission',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    name: { type: DataTypes.STRING, allowNull: false },
    code: { type: DataTypes.STRING, allowNull: false, unique: true },
    module: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT }
  },
  { tableName: 'permissions', underscored: true, timestamps: true, ...timestamps }
);

const RolePermission = sequelize.define(
  'RolePermission',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 }
  },
  { tableName: 'role_permissions', underscored: true, timestamps: true, ...timestamps }
);

const Organization = sequelize.define(
  'Organization',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    name: { type: DataTypes.STRING, allowNull: false },
    organization_type: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING },
    mobile: { type: DataTypes.STRING },
    address: { type: DataTypes.TEXT },
    subscription_plan: { type: DataTypes.STRING },
    subscription_start_date: { type: DataTypes.DATEONLY },
    subscription_end_date: { type: DataTypes.DATEONLY },
    is_active: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
  },
  { tableName: 'organizations', underscored: true, timestamps: true, ...timestamps }
);

const User = sequelize.define(
  'User',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    first_name: { type: DataTypes.STRING, allowNull: false },
    last_name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
    mobile: { type: DataTypes.STRING },
    password_hash: { type: DataTypes.STRING, allowNull: false },
    profile_image: { type: DataTypes.STRING },
    is_active: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    email_verified: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    last_login_at: { type: DataTypes.DATE }
  },
  { tableName: 'users', underscored: true, timestamps: true, ...timestamps }
);

const UserProfile = sequelize.define(
  'UserProfile',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    headline: { type: DataTypes.STRING },
    biography: { type: DataTypes.TEXT },
    date_of_birth: { type: DataTypes.DATEONLY },
    education_level: { type: DataTypes.STRING },
    current_job_title: { type: DataTypes.STRING },
    experience_years: { type: DataTypes.INTEGER },
    preferred_industries: { type: DataTypes.JSON },
    career_interests: { type: DataTypes.JSON },
    location: { type: DataTypes.STRING }
  },
  { tableName: 'user_profiles', underscored: true, timestamps: true, ...timestamps }
);

const Skill = sequelize.define(
  'Skill',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    name: { type: DataTypes.STRING, allowNull: false },
    category: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    is_active: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
  },
  { tableName: 'skills', underscored: true, timestamps: true, ...timestamps }
);

const UserSkill = sequelize.define(
  'UserSkill',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    proficiency_level: { type: DataTypes.STRING },
    experience_years: { type: DataTypes.INTEGER },
    target_level: { type: DataTypes.STRING }
  },
  { tableName: 'user_skills', underscored: true, timestamps: true, ...timestamps }
);

const CareerAssessment = sequelize.define(
  'CareerAssessment',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    assessment_type: { type: DataTypes.STRING, allowNull: false },
    answers_json: { type: DataTypes.JSON },
    result_json: { type: DataTypes.JSON },
    score: { type: DataTypes.FLOAT },
    completed_at: { type: DataTypes.DATE }
  },
  { tableName: 'career_assessments', underscored: true, timestamps: true, ...timestamps }
);

const CareerRoadmap = sequelize.define(
  'CareerRoadmap',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    title: { type: DataTypes.STRING, allowNull: false },
    target_role: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    status: { type: DataTypes.STRING },
    start_date: { type: DataTypes.DATEONLY },
    target_date: { type: DataTypes.DATEONLY }
  },
  { tableName: 'career_roadmaps', underscored: true, timestamps: true, ...timestamps }
);

const RoadmapStep = sequelize.define(
  'RoadmapStep',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    step_order: { type: DataTypes.INTEGER },
    status: { type: DataTypes.STRING },
    due_date: { type: DataTypes.DATEONLY }
  },
  { tableName: 'roadmap_steps', underscored: true, timestamps: true, ...timestamps }
);

const LearningPath = sequelize.define(
  'LearningPath',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    target_role: { type: DataTypes.STRING },
    difficulty_level: { type: DataTypes.STRING },
    estimated_duration: { type: DataTypes.STRING },
    is_active: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
  },
  { tableName: 'learning_paths', underscored: true, timestamps: true, ...timestamps }
);

const UserLearningPath = sequelize.define(
  'UserLearningPath',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    progress_percentage: { type: DataTypes.INTEGER, defaultValue: 0 },
    status: { type: DataTypes.STRING },
    started_at: { type: DataTypes.DATE },
    completed_at: { type: DataTypes.DATE }
  },
  { tableName: 'user_learning_paths', underscored: true, timestamps: true, ...timestamps }
);

const Job = sequelize.define(
  'Job',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    title: { type: DataTypes.STRING, allowNull: false },
    company_name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    required_skills_json: { type: DataTypes.JSON },
    experience_level: { type: DataTypes.STRING },
    employment_type: { type: DataTypes.STRING },
    location: { type: DataTypes.STRING },
    salary_range: { type: DataTypes.STRING },
    application_url: { type: DataTypes.STRING },
    is_active: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
  },
  { tableName: 'jobs', underscored: true, timestamps: true, ...timestamps }
);

const Resume = sequelize.define(
  'Resume',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    title: { type: DataTypes.STRING, allowNull: false },
    template_name: { type: DataTypes.STRING },
    resume_data_json: { type: DataTypes.JSON },
    file_path: { type: DataTypes.STRING },
    is_default: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false }
  },
  { tableName: 'resumes', underscored: true, timestamps: true, ...timestamps }
);

const InterviewQuestion = sequelize.define(
  'InterviewQuestion',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    category: { type: DataTypes.STRING },
    question: { type: DataTypes.TEXT, allowNull: false },
    answer: { type: DataTypes.TEXT },
    difficulty_level: { type: DataTypes.STRING },
    role_name: { type: DataTypes.STRING },
    is_active: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
  },
  { tableName: 'interview_questions', underscored: true, timestamps: true, ...timestamps }
);

const CareerGoal = sequelize.define(
  'CareerGoal',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    goal_type: { type: DataTypes.STRING },
    target_date: { type: DataTypes.DATEONLY },
    status: { type: DataTypes.STRING },
    progress_percentage: { type: DataTypes.INTEGER, defaultValue: 0 }
  },
  { tableName: 'career_goals', underscored: true, timestamps: true, ...timestamps }
);

const Notification = sequelize.define(
  'Notification',
  {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    title: { type: DataTypes.STRING, allowNull: false },
    message: { type: DataTypes.TEXT, allowNull: false },
    notification_type: { type: DataTypes.STRING },
    is_read: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false }
  },
  { tableName: 'notifications', underscored: true, timestamps: true, ...timestamps }
);

Role.hasMany(User, { foreignKey: 'role_id', as: 'users' });
User.belongsTo(Role, { foreignKey: 'role_id', as: 'role' });
Organization.hasMany(User, { foreignKey: 'organization_id', as: 'users' });
User.belongsTo(Organization, { foreignKey: 'organization_id', as: 'organization' });
User.hasOne(UserProfile, { foreignKey: 'user_id', as: 'profile' });
UserProfile.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Role.belongsToMany(Permission, {
  through: RolePermission,
  foreignKey: 'role_id',
  otherKey: 'permission_id',
  as: 'permissions'
});
Permission.belongsToMany(Role, {
  through: RolePermission,
  foreignKey: 'permission_id',
  otherKey: 'role_id',
  as: 'roles'
});
User.belongsToMany(Skill, {
  through: UserSkill,
  foreignKey: 'user_id',
  otherKey: 'skill_id',
  as: 'skills'
});
Skill.belongsToMany(User, {
  through: UserSkill,
  foreignKey: 'skill_id',
  otherKey: 'user_id',
  as: 'users'
});
User.hasMany(CareerAssessment, { foreignKey: 'user_id', as: 'assessments' });
CareerAssessment.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
User.hasMany(CareerRoadmap, { foreignKey: 'user_id', as: 'roadmaps' });
CareerRoadmap.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
CareerRoadmap.hasMany(RoadmapStep, { foreignKey: 'roadmap_id', as: 'steps' });
RoadmapStep.belongsTo(CareerRoadmap, { foreignKey: 'roadmap_id', as: 'roadmap' });
User.belongsToMany(LearningPath, {
  through: UserLearningPath,
  foreignKey: 'user_id',
  otherKey: 'learning_path_id',
  as: 'learningPaths'
});
LearningPath.belongsToMany(User, {
  through: UserLearningPath,
  foreignKey: 'learning_path_id',
  otherKey: 'user_id',
  as: 'users'
});
User.hasMany(Resume, { foreignKey: 'user_id', as: 'resumes' });
Resume.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
User.hasMany(CareerGoal, { foreignKey: 'user_id', as: 'goals' });
CareerGoal.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
User.hasMany(Notification, { foreignKey: 'user_id', as: 'notifications' });
Notification.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = {
  sequelize,
  Role,
  Permission,
  RolePermission,
  Organization,
  User,
  UserProfile,
  Skill,
  UserSkill,
  CareerAssessment,
  CareerRoadmap,
  RoadmapStep,
  LearningPath,
  UserLearningPath,
  Job,
  Resume,
  InterviewQuestion,
  CareerGoal,
  Notification
};
