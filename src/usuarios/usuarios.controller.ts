
import {
  Controller,
  Get,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/dto/roles.decorator.js';
import { Rol } from '../generated/prisma/enums.js';

import { UsuariosService } from './usuarios.service.js';
import { PerfilResponseDto } from './dto/perfil-response.dto.js';

interface JwtUser {
  id: number;
  correo: string;
  role: Rol;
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
    return this.usuariosService.consultarPerfil(req.user.id);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Rol.ADMIN, Rol.AGENTE)
  listarUsuarios(@Query('rol') rol?: string) {
    return this.usuariosService.listarUsuarios(rol);
  }
}
