import { NestFactory } from '@nestjs/core';
import { GatewayModule } from './gateway.module';
import { requestIdMiddleware } from './middleware';
import { pinoHttp } from 'pino-http';

async function bootstrap() {
  const app = await NestFactory.create(GatewayModule);
  app.enableCors();
  app.use(
    requestIdMiddleware,
    pinoHttp({
      useLevel: 'info', // todo configurable via config
      redact: { paths: ['req.headers'] },
    }),
  );
  await app.listen(process.env.port ?? 3000);
  console.log(`Gateway is listening at address: ${await app.getUrl()}`);
}

bootstrap().catch(console.error);
