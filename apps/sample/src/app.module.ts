import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SharedlibModule } from '@app/sharedlib';
import { MathModule } from './math/math.module';
import { EchoModule } from './echo/echo.module';
import { ConfigModule } from '@app/sharedlib/config';
import { MicroserviceFiltersProviders } from '@app/sharedlib/microservice-filters';
import { DbModule } from '@app/db';
import { TasksModule } from './tasks/tasks.module';
import { AuthModule } from './auth/auth.module';
import { ContextLoggerModule } from '@app/context-logger';

@Module({
  imports: [
    SharedlibModule,
    ContextLoggerModule.forRoot(),
    ConfigModule.forRoot({ prefix: 'SAMPLE', global: true }),
    DbModule.forRoot(),
    MathModule,
    EchoModule,
    TasksModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService, ...MicroserviceFiltersProviders],
})
export class AppModule {}
