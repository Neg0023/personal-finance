import { Module, type NestApplicationOptions } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { HealthController } from './modules/health/health.controller';

@Module({ controllers: [HealthController] })
class AppModule {}

export async function createApp(options?: NestApplicationOptions) {
  const app = await NestFactory.create(AppModule, options);
  app.setGlobalPrefix('v1');
  return app;
}
