import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import {
  MicroserviceRequest,
  MicroserviceRequestDto,
  MicroserviceResponseDto,
} from '@app/sharedlib/microservice-dto';
import { InternalError, ValidationError } from '@app/sharedlib/errors';

@Controller()
export class EchoController {
  constructor() {}

  @MessagePattern('echo.echo')
  echo(@MicroserviceRequest() req: MicroserviceRequestDto) {
    return MicroserviceResponseDto.statusOkFromData(req);
  }

  @MessagePattern('echo.error')
  error() {
    if (Math.random() > 0.5) {
      throw new ValidationError();
    }
    throw new InternalError('Dummy Error');
  }
}
