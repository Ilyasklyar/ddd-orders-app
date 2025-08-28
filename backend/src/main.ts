import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Allow CORS for local frontend
  app.enableCors({
    origin: 'http://localhost:3000',
    credentials: true,
  });

  // Validate incoming DTOs
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  await app.listen(5000);
  console.log('Backend running at http://localhost:5000');
}
bootstrap();
