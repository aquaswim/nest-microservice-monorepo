import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { ExpressReq } from '@app/sharedlib/microservice-dto';
import { ConfigService } from '@app/sharedlib/config';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';
import { ContextLoggerService } from '@app/context-logger';

@Injectable()
export class SampleAuthGuard implements CanActivate {
  private sampleClient: ReturnType<typeof ClientProxyFactory.create>;

  constructor(
    private logger: ContextLoggerService,
    config: ConfigService,
  ) {
    this.sampleClient = ClientProxyFactory.create({
      transport: Transport.TCP,
      options: {
        host: config.get<string>('SAMPLE_SERVICE_HOST', 'localhost'),
        port: config.get<number>('SAMPLE_SERVICE_PORT', 3001),
      },
    });
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<ExpressReq>();
    if (!req.header('x-api-key')) {
      this.logger.error('missing x-api-key');
      return false;
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    req.session = await firstValueFrom(
      this.sampleClient.send('auth.verify', req.header('x-api-key')),
    );
    return true;
  }
}
