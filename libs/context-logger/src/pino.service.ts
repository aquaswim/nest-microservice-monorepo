import { Injectable, Scope } from '@nestjs/common';
import pino from 'pino';

@Injectable({ scope: Scope.DEFAULT })
export class PinoService {
  private readonly logger: pino.Logger;

  constructor() {
    this.logger = pino();
  }

  get l() {
    return this.logger;
  }
}
