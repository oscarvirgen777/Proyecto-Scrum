
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { PerfilResponseDto } from './dto/perfil-response.dto.js';
import { Rol } from '../generated/prisma/enums.js';

@Injectable()
export class UsuariosService {
  constructor(private readonly prisma: PrismaService) {}

  async consultarPerfil(userId: number): Promise<PerfilResponseDto> {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id: userId },
      select: {
        id: true,
        nombre: true,
        email: true,
        rol: true,
        activo: true,
        created_at: true,
        updated_at: true,
      },
    });

    if (!usuario) {
      throw new NotFoundException('El usuario no existe');
    }

    return usuario;
  }

  async listarUsuarios(rol?: string) {
    if (rol && !Object.values(Rol).some((value) => value === rol)) {
      throw new BadRequestException('El rol indicado no es válido');
    }

    return this.prisma.usuario.findMany({
      where: rol ? { rol: rol as Rol } : undefined,
      select: {
        id: true,
        nombre: true,
        email: true,
        rol: true,
        activo: true,
        created_at: true,
        updated_at: true,
      },
      orderBy: {
        id: 'asc',
      },
    });
  }
}
