const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'benserverplex.ddns.net',
  user: 'alunos',
  password: 'senhaAlunos',
  database: 'web_03tb',
  port: 3306
});

module.exports = pool;