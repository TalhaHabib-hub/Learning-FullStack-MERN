const mysql = require('mysql2');
require('dotenv').config();

const { MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE } = process.env;

if ([MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE].some(value => value === undefined)) {
  throw new Error('Missing required MySQL environment variables');
}

const pool = mysql.createPool({
  host: MYSQL_HOST,
  user: MYSQL_USER,
  password: MYSQL_PASSWORD,
  database: MYSQL_DATABASE,
});

module.exports = pool.promise();

