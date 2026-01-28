import {
  Controller,
  Delete,
  Get,
  Inject,
  Patch,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { BaseProxyController } from '../base-proxy.controller';
import { ExpressReq, ExpressResp } from '@app/sharedlib/microservice-dto';
import { SampleAuthGuard } from '../../sample-auth.guard';
import { ClientProxy } from '@nestjs/microservices';
import { SAMPLE_SVC_CLIENT } from '../service-names';

@Controller('tasks')
@UseGuards(SampleAuthGuard)
export class SampleTaskResourceController extends BaseProxyController {
  constructor(@Inject(SAMPLE_SVC_CLIENT) client: ClientProxy) {
    super(client);
  }

  @Post()
  create(@Req() req: ExpressReq, @Res() res: ExpressResp) {
    return this.proxyRequest('tasks.create', req, res);
  }

  @Get()
  findAll(@Req() req: ExpressReq, @Res() res: ExpressResp) {
    return this.proxyRequest('tasks.findAll', req, res);
  }

  @Get(':id')
  findOne(@Req() req: ExpressReq, @Res() res: ExpressResp) {
    return this.proxyRequest('tasks.findOne', req, res);
  }

  @Patch(':id')
  update(@Req() req: ExpressReq, @Res() res: ExpressResp) {
    return this.proxyRequest('tasks.update', req, res);
  }

  @Delete(':id')
  remove(@Req() req: ExpressReq, @Res() res: ExpressResp) {
    return this.proxyRequest('tasks.remove', req, res);
  }
}
