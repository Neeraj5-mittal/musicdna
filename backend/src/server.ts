import 'dotenv/config';
import app from './app';
import { connectDatabase } from './config/database';
import { connectRedis } from './config/redis';
import { logger } from './utils/logger';

const PORT = parseInt(process.env.PORT || '5000', 10);

async function bootstrap() {
  try {
    // Connect to MongoDB Atlas
    await connectDatabase();
    logger.info('✅ MongoDB Atlas connected');

    // Connect to Redis (Optional for local dev)
    try {
      await connectRedis();
      logger.info('✅ Redis connected');
    } catch (err) {
      logger.warn('⚠️ Redis connection failed, continuing without Redis');
    }

    // Start Express server
    const server = app.listen(PORT, '0.0.0.0', () => {
      logger.info(`🚀 MusicDNA API running on port ${PORT} [${process.env.NODE_ENV}]`);
      logger.info(`📡 Health check: http://localhost:${PORT}/health`);
    });

    // Graceful shutdown
    const shutdown = async (signal: string) => {
      logger.info(`Received ${signal}. Shutting down gracefully...`);
      server.close(() => {
        logger.info('HTTP server closed');
        process.exit(0);
      });
      setTimeout(() => process.exit(1), 10000);
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('unhandledRejection', (reason) => {
      logger.error('Unhandled rejection:', reason);
    });

  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

bootstrap();
