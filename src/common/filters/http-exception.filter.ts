import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger('ExceptionFilter');

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    // handle nest common http exception
    const isHttpException = exception instanceof HttpException;

    const status = isHttpException 
      ? exception.getStatus() 
      : HttpStatus.INTERNAL_SERVER_ERROR;

    let message: string;
    if (isHttpException) {
      const res: any = exception.getResponse();
      message = typeof res === 'object' 
        ? (Array.isArray(res.message) ? res.message[0] : res.message)
        : res;
    } else {
      this.logger.error(`[INTERNAL_SERVER_ERROR] ${request.method} ${request.url}`, (exception as Error).stack);
      message = 'Internal Server Error';
    }

    response.status(status).json({
      code: status,
      message,
      path: request.url,
      data: {},
      timestamp: new Date().toISOString(),
    });
  }
}
