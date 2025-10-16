import { DataSource } from 'typeorm';
import { User } from './users/user.entity';
import { Report } from './reports/report.entity';

const isTest = process.env.NODE_ENV === 'test';

export const AppDataSource = new DataSource({
  type: 'sqlite',
  // نستخدم test.sqlite في التست و db.sqlite في التطوير
  database: isTest ? 'test.sqlite' : 'db.sqlite',
  entities: [User, Report],
  migrations: ['dist/migrations/*.js'],
  synchronize: false,
  dropSchema: isTest,
  logging: false,
});
