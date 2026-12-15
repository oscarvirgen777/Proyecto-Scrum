import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Rol } from '../generated/prisma/enums.js';

@Injectable()
export class TicketsService {
  constructor(private readonly prisma: PrismaService) {}

  listarVisibles(usuarioId: number, rol: Rol) {
    return this.prisma.ticket.findMany({
      where: rol === Rol.EMPLEADO ? { usuario_id: usuarioId } : undefined,
      include: {
        categoria: true,
        usuario: { select: { id: true, nombre: true, email: true } },
        agente: { select: { id: true, nombre: true, email: true } },
      },
      orderBy: { created_at: 'desc' },
    });
  }

  async consultarVisible(id: number, usuarioId: number, rol: Rol) {
    const ticket = await this.prisma.ticket.findFirst({
      where:
        rol === Rol.EMPLEADO ? { id, usuario_id: usuarioId } : { id },
      include: {
        categoria: true,
        usuario: { select: { id: true, nombre: true, email: true } },
        agente: { select: { id: true, nombre: true, email: true } },
      },
    });

    if (!ticket) {
      throw new NotFoundException('El ticket no existe o no está disponible');
    }

    return ticket;
  }
}
