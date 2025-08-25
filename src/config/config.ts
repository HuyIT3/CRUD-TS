import { Dialect } from 'sequelize';

interface IConfig {
  username: string;
  password: string;
  database: string;
  host: string;
  dialect: Dialect;
}

const config: { [key: string]: IConfig } = {
  development: {
    username: 'root',
    password: '123456',
    database: 'test_db',
    host: '127.0.0.1',
    dialect: 'mysql'
  }
};

export default config;
