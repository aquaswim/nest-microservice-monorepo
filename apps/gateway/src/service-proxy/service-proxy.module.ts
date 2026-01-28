import { Module } from '@nestjs/common';
import { SampleController } from './sample/sample.controller';
import { SampleTaskResourceController } from './sample/sample-task-resource.controller';
import { SAMPLE_SVC_CLIENT } from './service-names';
import { ConfigService } from '@app/sharedlib/config';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';

@Module({
  providers: [
    {
      provide: SAMPLE_SVC_CLIENT,
      useFactory: (config: ConfigService) =>
        ClientProxyFactory.create({
          transport: Transport.TCP,
          options: {
            host: config.get<string>('SAMPLE_SERVICE_HOST', 'localhost'),
            port: config.get<number>('SAMPLE_SERVICE_PORT', 3001),
          },
        }),
      inject: [ConfigService],
    },
  ],
  controllers: [SampleController, SampleTaskResourceController],
})
export class ServiceProxyModule {}
