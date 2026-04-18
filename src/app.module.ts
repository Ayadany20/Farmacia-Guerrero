import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { MailerModule } from '@nestjs-modules/mailer';
import { MedicinesModule } from './medicines/medicines.module';

@Module({
  imports: [
    AuthModule, 
    PrismaModule,
    MailerModule.forRoot({
      transport: {
        host: 'smtp.gmail.com',
        auth: {
          user: 'ayadanymesinogarcia@gmail.com',
          pass: 'ihyn vall poie mist',
        },
      },
      defaults: {
        from: '"Farmacia Guerrero🌴" <tu_correo@gmail.com>',
      },
    }),
    MedicinesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}