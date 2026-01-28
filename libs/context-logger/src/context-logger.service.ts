import {
  Inject,
  Injectable,
  LoggerService,
  LogLevel,
  Scope,
} from '@nestjs/common';
import { PinoService } from '@app/context-logger/pino.service';
import { CONTEXT } from '@nestjs/microservices';
import { IMicroserviceRequestDto } from '@app/sharedlib/microservice-dto';
import { IContextData } from '@app/context-logger/context-data.interface';

@Injectable({ scope: Scope.REQUEST })
export class ContextLoggerService implements LoggerService {
  logger: ReturnType<typeof this.pino.l.child>;

  constructor(
    readonly pino: PinoService,
    @Inject(CONTEXT) context: Record<string, unknown>,
  ) {
    const contextData: IContextData = {};
    if (context.id) {
      contextData.reqId = context.id as string;
    } else if (
      context.data &&
      (context.data as IMicroserviceRequestDto).reqId
    ) {
      contextData.reqId = (context.data as IMicroserviceRequestDto).reqId!;
    } else {
      this.pino.l.child({ context }).warn('No reqId found in context');
    }
    this.logger = this.pino.l.child({ context: contextData });
  }

  private opl(...optionalParams: any[]) {
    if (optionalParams.length === 0) return this.logger;
    return this.logger.child({ logData: optionalParams });
  }

  log(message: any, ...optionalParams: any[]) {
    this.opl(optionalParams).info(message);
  }
  error(message: any, ...optionalParams: any[]) {
    this.opl(optionalParams).error(message);
  }
  warn(message: any, ...optionalParams: any[]) {
    this.opl(optionalParams).warn(message);
  }
  debug(message: any, ...optionalParams: any[]) {
    this.opl(optionalParams).debug(message);
  }
  verbose(message: any, ...optionalParams: any[]) {
    this.opl(optionalParams).trace(message);
  }
  fatal(message: any, ...optionalParams: any[]) {
    this.opl(optionalParams).fatal(message);
  }
  setLogLevels?(level: LogLevel[]) {
    throw new Error('Method not implemented.');
  }
}
