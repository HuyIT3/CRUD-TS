import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'test_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASS || 'DuHoangHuy@abc1',
  {
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: 'mysql',
    logging: false,
  }
);

export default sequelize;
