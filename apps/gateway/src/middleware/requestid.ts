import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';

const headerRequestId = 'X-Request-Id';

function generateRequestId() {
  return randomUUID();
}

export function requestIdMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const reqId = req.header(headerRequestId) || generateRequestId();
  res.header(headerRequestId, reqId);
  req.headers[headerRequestId] = reqId;
  next();
}
