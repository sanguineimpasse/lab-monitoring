import 'dotenv/config';
import { Sequelize } from 'sequelize';

// const sequelize = new Sequelize('sqlite::memory:'); //quick testing (only stores to RAM)
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: `${process.env.DATABASE_NAME}.sqlite` || './app.sqlite'
});

export default sequelize;