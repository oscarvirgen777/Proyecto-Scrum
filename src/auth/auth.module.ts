import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { JwtStrategy } from './strategies/jwt.strategy';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { RolesGuard } from './guards/roles.guard.js';
@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'clave_secreta_super_segura',
      signOptions: { expiresIn: '8h' },
    }),
  ],
  controllers: [AuthController],
providers: [
  AuthService,
  JwtStrategy,
  JwtAuthGuard,
  RolesGuard,
],

exports: [
  JwtModule,
  JwtAuthGuard,
  RolesGuard,
],
})
export class AuthModule {}
