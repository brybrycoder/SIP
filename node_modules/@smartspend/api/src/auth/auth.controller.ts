import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { LoginSchema, RegisterSchema, RefreshSchema } from '@smartspend/shared';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() body: unknown) {
    const parsed = RegisterSchema.parse(body);
    return this.authService.register(parsed);
  }

  @Post('login')
  async login(@Body() body: unknown) {
    const parsed = LoginSchema.parse(body);
    return this.authService.login(parsed.email, parsed.password);
  }

  @Post('logout')
  async logout() {
    return { message: 'Logged out' };
  }

  @Post('refresh')
  async refresh(@Body() body: unknown) {
    const parsed = RefreshSchema.parse(body);
    return this.authService.refresh(parsed.refreshToken);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async me(@Req() req: any) {
    return { id: req.user.userId, email: req.user.email };
  }
}
