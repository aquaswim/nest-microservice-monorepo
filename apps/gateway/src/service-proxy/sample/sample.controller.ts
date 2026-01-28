import { All, Controller, Get, Inject, Post, Req, Res } from '@nestjs/common';
import { ExpressReq, ExpressResp } from '@app/sharedlib/microservice-dto';
import { BaseProxyController } from '../base-proxy.controller';
import { SAMPLE_SVC_CLIENT } from '../service-names';
import { ClientProxy } from '@nestjs/microservices';

@Controller('sample')
export class SampleController extends BaseProxyController {
  constructor(@Inject(SAMPLE_SVC_CLIENT) client: ClientProxy) {
    super(client);
  }

  @All('echo')
  public async echo(@Req() req: ExpressReq, @Res() res: ExpressResp) {
    return this.proxyRequest('echo.echo', req, res);
  }

  @Get('echo/error')
  public async echoError(@Req() req: ExpressReq, @Res() res: ExpressResp) {
    return this.proxyRequest('echo.error', req, res);
  }

  @Post('math/sum')
  public async mathSum(@Req() req: ExpressReq, @Res() res: ExpressResp) {
    return this.proxyRequest('math.sum', req, res);
  }
}
