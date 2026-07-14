const { Sequelize } = require('sequelize');
const { env } = require('./environment');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: env.dbStorage,
  logging: env.nodeEnv === 'development' ? console.log : false
});

module.exports = { sequelize };
