// Settings for sequelize-cli. The values come from backend/.env, never write them here.
require('dotenv').config({ path: require('path').resolve(__dirname, '../../../../.env') });

module.exports = {
  "development": {
    "username": process.env.DB_USER,
    "password": process.env.DB_PASS,
    "database":process.env.DB_NAME_DEVELOPMENT,
    "host": process.env.DB_HOST,
    "dialect": process.env.DB_DIALECT
  },
  "test": {
    "username": process.env.DB_USER,
    "password": process.env.DB_PASS,
    "database": process.env.DB_NAME_TEST,
    "host": process.env.DB_HOST,
    "dialect": process.env.DB_DIALECT
  },
  "production": {
    "username": process.env.DB_USER,
    "password": process.env.DB_PASS,
    "database": process.env.DB_NAME_PRODUCTION,
    "host": process.env.DB_HOST,
    "dialect":process.env.DB_DIALECT
  }
};
