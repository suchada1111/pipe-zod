import 'reflect-metadata';
import { VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { z } from 'zod'; // 1. เพิ่มบรรทัดนี้

async function bootstrap() {
  z.config(z.locales.th()); // 2. เพิ่มบรรทัดนี้
  const app = await NestFactory.create(AppModule);
  app.enableVersioning({ type: VersioningType.URI });
  await app.listen(3000);
}
bootstrap();