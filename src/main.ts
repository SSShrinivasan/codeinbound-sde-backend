import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,              // strips unknown fields
      forbidNonWhitelisted: true,   // error if unknown fields included
      transform: true,              // converts types automatically
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
