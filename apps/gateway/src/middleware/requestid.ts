import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';
import { HeaderRequestId } from '@app/sharedlib/constants';

function generateRequestId() {
  return randomUUID();
}

export function requestIdMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const reqId = req.header(HeaderRequestId) || generateRequestId();
  res.header(HeaderRequestId, reqId);
  req.headers[HeaderRequestId] = reqId;
  req.id = reqId;
  next();
}
