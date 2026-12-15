
import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UsuariosService } from './usuarios.service';
import { PerfilResponseDto } from './dto/perfil-response.dto';

interface JwtUser {
  userId: number;
  email?: string;
}

type AuthenticatedRequest = Request & {
  user: JwtUser;
};

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get('perfil')
  @UseGuards(JwtAuthGuard)
  consultarPerfil(
    @Req() req: AuthenticatedRequest,
  ): Promise<PerfilResponseDto> {
    return this.usuariosService.consultarPerfil(req.user.userId);
  }
}
