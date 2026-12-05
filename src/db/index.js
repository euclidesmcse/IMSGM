const config = require('../config');

async function createRepository() {
  if (config.dbProvider === 'sqlserver') return require('./sqlserver').createSqlServerRepository(config.sql);
  return require('./sqlite').createSqliteRepository(config.sqlitePath);
}

module.exports = { createRepository };
