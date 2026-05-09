import mongoose from 'mongoose';
import { logger } from '../utils/logger';

const MONGODB_OPTIONS: mongoose.ConnectOptions = {
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 45000,
  maxPoolSize: 20,
  minPoolSize: 5,
  retryWrites: true,
};

export async function connectDatabase(): Promise<void> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not defined in environment variables');

  mongoose.set('strict', true);
  mongoose.set('strictQuery', false);

  mongoose.connection.on('connected', () => logger.info('MongoDB: Connected'));
  mongoose.connection.on('error', (err: Error) => logger.error('MongoDB error:', err));
  mongoose.connection.on('disconnected', () => logger.warn('MongoDB: Disconnected'));

  await mongoose.connect(uri, MONGODB_OPTIONS);
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.connection.close();
  logger.info('MongoDB: Disconnected gracefully');
}

export default mongoose;
