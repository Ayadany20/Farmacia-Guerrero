import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  // 🛡️ CORRECCIÓN: El nombre correcto es canActivate
  async canActivate(context: ExecutionContext): Promise<boolean> {
    console.log('--- 🛡️ EL GUARDIÁN ESTÁ REVISANDO LA PUERTA ---');
    
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      console.log('❌ Acceso denegado: No se encontró token');
      throw new UnauthorizedException('No se proporcionó un token de seguridad');
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: 'MI_CLAVE_SECRETA_SUPER_SEGURA', 
      });
      request['user'] = payload;
      console.log('✅ Acceso permitido para:', payload.email);
    } catch {
      console.log('❌ Acceso denegado: Token inválido');
      throw new UnauthorizedException('Token inválido o expirado');
    }
    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}