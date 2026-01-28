import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { InternalError, ValidationError } from '@app/sharedlib/errors';
import { ExpressReq } from '@app/sharedlib/microservice-dto/express';
import { HeaderRequestId } from '@app/sharedlib/constants';

export interface IMicroserviceRequestDto<TBody = unknown> {
  reqId?: string;
  url: string;
  params: Record<string, string>;
  body: TBody;
  query: unknown;
  session: unknown;

  // this is typeguard
  readonly MicroserviceRequestDto: boolean;
}

export class MicroserviceRequestDto<TBody = unknown>
  implements IMicroserviceRequestDto<TBody>
{
  MicroserviceRequestDto = true;

  constructor(
    public url: string,
    public params: Record<string, string>,
    public body: TBody,
    public query: unknown,
    public session: unknown,
    public reqId?: string,
  ) {}

  static fromExpress(req: ExpressReq): MicroserviceRequestDto {
    return new MicroserviceRequestDto(
      req.url,
      req.params,
      req.body,
      req.query,
      req.session,
      req.headers[HeaderRequestId] as string,
    );
  }

  async getAndValidateBody<T = TBody>(type: { new (): T }) {
    // transform to class
    const body = plainToInstance(type, this.body);
    // validate
    const validateRes = await validate(body as object);
    if (validateRes.length > 0) {
      // something that can be translated by gateway (use filter)
      throw ValidationError.fromClassValidatorErrors(validateRes);
    }
    return body;
  }

  getParam(key: string) {
    return this.params[key];
  }

  getParamInt(key: string) {
    return parseInt(this.getParam(key), 10);
  }
}

export const MicroserviceRequest = createParamDecorator(
  (_: unknown, ctx: ExecutionContext) => {
    const rpcArgs = ctx.switchToRpc();
    const data = rpcArgs.getData<IMicroserviceRequestDto>();
    // check for type guard
    if (!data.MicroserviceRequestDto) {
      throw new InternalError('Invalid input dto');
    }
    return plainToInstance(MicroserviceRequestDto, data);
  },
);
