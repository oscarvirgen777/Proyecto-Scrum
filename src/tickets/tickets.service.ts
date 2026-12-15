import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class TicketsService {
  constructor(private readonly prisma: PrismaService) {}

  listarPropios(usuarioId: number) {
    return this.prisma.ticket.findMany({
      where: { usuario_id: usuarioId },
      include: {
        categoria: true,
        usuario: { select: { id: true, nombre: true, email: true } },
        agente: { select: { id: true, nombre: true, email: true } },
      },
      orderBy: { created_at: 'desc' },
    });
  }

  async consultarPropio(id: number, usuarioId: number) {
    const ticket = await this.prisma.ticket.findFirst({
      where: { id, usuario_id: usuarioId },
      include: {
        categoria: true,
        usuario: { select: { id: true, nombre: true, email: true } },
        agente: { select: { id: true, nombre: true, email: true } },
      },
    });

    if (!ticket) {
      throw new NotFoundException('El ticket no existe o no te pertenece');
    }

    return ticket;
  }
}
