import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt'; 
import { MailerService } from '@nestjs-modules/mailer';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private mailerService: MailerService,
  ) {}

  // 1. REGISTRO + ENVÍO DE EMAIL
  async register(data: any) {
    // Verificar si ya existe para evitar el error P2002 que vimos antes
    const existingUser = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new ConflictException('El correo ya está registrado');
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        code: code,
      },
    });

    try {
      await this.mailerService.sendMail({
        to: user.email,
        subject: 'Verifica tu cuenta - Farmacia Guerrero🌴',
        html: `
              <div style="font-family: Arial, sans-serif; color: #333;">
                <p><strong>¡Bienvenido a Farmacia Guerrero!</strong></p>
                <p>Gracias por unirte a <strong>Farmacia Guerrero</strong>, tu farmacia confiable en Guerrero.</p>
                <p>¡Estamos felices de tenerte con nosotros!</p>
                <p>Tu código de seguridad es:</p>
                <h3 style="color: #2E8B57;">${code}</h3>
                <p>⚠️ Este código es válido por 10 minutos.</p>
              </div>`

      });
    } catch (error) {
      console.error('Error al enviar mail:', error);
    }

    return { message: 'Usuario registrado. Revisa tu correo.', userId: user.id };
  }


  async login(data: any) {
    const user = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) throw new UnauthorizedException('Usuario no encontrado');

    const isMatch = await bcrypt.compare(data.password, user.password);
    if (!isMatch) throw new UnauthorizedException('Contraseña incorrecta');

    const payload = { sub: user.id, email: user.email };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }


  async verifyCode(data: { email: string; code: string }) {
    const user = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user || user.code !== data.code) {
      throw new UnauthorizedException('Código incorrecto o usuario no existe');
    }


    await this.prisma.user.update({
      where: { email: data.email },
      data: { code: null }, 
    });

    return { message: '¡Cuenta verificada con éxito!' };
  }
}