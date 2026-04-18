import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(@Body() body: any) {
    return this.authService.register(body);
  }

  @HttpCode(HttpStatus.OK)
  @Post('login')
  login(@Body() body: any) {
    return this.authService.login(body);
  }

  @HttpCode(HttpStatus.OK)
  @Post('verify')
  verify(@Body() body: { email: string; code: string }) {
    return this.authService.verifyCode(body);
  }
}