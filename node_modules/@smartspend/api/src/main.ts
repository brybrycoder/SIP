import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { existsSync, mkdirSync } from 'fs';

const corsOrigins = (process.env.FRONTEND_ORIGIN ?? '').split(',').filter((o) => o.length > 0);

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  if (corsOrigins.length > 0) {
    app.enableCors({
      origin: corsOrigins,
      credentials: true
    });
  } else {
    app.enableCors();
  }

  const config = new DocumentBuilder()
    .setTitle('SmartSpend+ API')
    .setDescription('SmartSpend+ budgeting and pantry API')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  const uploadDir = process.env.UPLOAD_DIR ?? './uploads';
  if (!existsSync(uploadDir)) {
    mkdirSync(uploadDir, { recursive: true });
  }

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
