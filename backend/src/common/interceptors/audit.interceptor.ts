import { CallHandler, ExecutionContext, Injectable, NestInterceptor, Logger } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  private readonly logger = new Logger(AuditInterceptor.name);

  constructor(private prisma: PrismaService) { }

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const method = req.method;
    const url = req.url;

    // Only audit write operations
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
      return next.handle().pipe(
        tap(async (data) => {
          try {
            const user = req.user;
            if (user) {
              await this.prisma.auditLog.create({
                data: {
                  userId: user.id,
                  action: method,
                  entity: 'API_Request', // Generic entity for now
                  entityId: data?.id || 'N/A', // Attempt to capture ID
                  metadata: {
                    url: url,
                    body: req.body,
                    params: req.params,
                  },
                  ipAddress: req.ip,
                  userAgent: req.headers['user-agent'],
                },
              });
              this.logger.log(`Audit: ${method} ${url} by ${user.id}`);
            }
          } catch (e) {
            this.logger.error('Failed to log audit entry', e);
          }
        }),
      );
    }

    return next.handle();
  }
}
