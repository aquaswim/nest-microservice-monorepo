import { DynamicModule, Module } from '@nestjs/common';
import { ContextLoggerService } from '@app/context-logger/context-logger.service';
import { PinoService } from '@app/context-logger/pino.service';

@Module({})
export class ContextLoggerModule {
  static forRoot(): DynamicModule {
    return {
      global: true,
      module: ContextLoggerModule,
      providers: [PinoService, ContextLoggerService],
      exports: [ContextLoggerService],
    };
  }
}
