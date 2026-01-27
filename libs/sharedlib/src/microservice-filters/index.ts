import { ArgumentsHost, Catch, Logger } from '@nestjs/common';
import { BaseRpcExceptionFilter, RpcException } from '@nestjs/microservices';
import { Observable } from 'rxjs';
import { MicroserviceResponseDto } from '@app/sharedlib/microservice-dto';
import { APP_FILTER } from '@nestjs/core';
import { AppErrorFiltersProviders } from '@app/sharedlib/microservice-filters/app-error.filter';
import { TypeormErrorFiltersProviders } from '@app/sharedlib/microservice-filters/typeorm.filter';

@Catch()
export class AllExceptionsFilter extends BaseRpcExceptionFilter {
  log = new Logger(this.constructor.name);

  catch(exception: any, host: ArgumentsHost): Observable<any> {
    this.log.error('service general error received', exception);
    const fmtErr = new RpcException(
      new MicroserviceResponseDto(exception, 500, 'Internal Server Error'),
    );
    return super.catch(fmtErr, host);
  }
}

export * from './app-error.filter';
export * from './typeorm.filter';

export const MicroserviceFiltersProviders = [
  {
    provide: APP_FILTER,
    useClass: AllExceptionsFilter,
  },
  ...AppErrorFiltersProviders,
  ...TypeormErrorFiltersProviders,
];
