const fs = require('fs');
const path = require('path');
const { app } = require('./app');
const { env } = require('./config/environment');
const { sequelize } = require('./config/database');
const { seedDefaults } = require('./seeders/seed');

const bootstrap = async () => {
  fs.mkdirSync(path.resolve(process.cwd(), 'database'), { recursive: true });
  fs.mkdirSync(path.resolve(process.cwd(), 'uploads'), { recursive: true });
  fs.mkdirSync(path.resolve(process.cwd(), 'logs'), { recursive: true });

  await sequelize.authenticate();
  await sequelize.sync({ alter: env.nodeEnv === 'development' });
  await seedDefaults();

  app.listen(env.port, () => {
    console.log(`CareerOS API listening on http://localhost:${env.port}`);
  });
};

bootstrap().catch((error) => {
  console.error('Failed to start CareerOS API', error);
  process.exit(1);
});
