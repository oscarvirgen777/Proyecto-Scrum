import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Rol } from '../generated/prisma/enums.js';
import { CreateComentarioDto } from './dto/create-comentario.dto.js';

type UsuarioActual = {
  id: number;
  rol: Rol;
};

@Injectable()
export class ComentariosService {
  constructor(private readonly prisma: PrismaService) {}

  private async obtenerTicketValidado(ticketId: number, usuario: UsuarioActual) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { id: ticketId },
      select: {
        id: true,
        usuario_id: true,
        agente_id: true,
      },
    });

    if (!ticket) {
      throw new NotFoundException(`No se encontró el ticket con id ${ticketId}`);
    }

    if (usuario.rol === Rol.EMPLEADO && ticket.usuario_id !== usuario.id) {
      throw new ForbiddenException(
        'Un empleado solo puede interactuar con comentarios de sus propios tickets',
      );
    }

    return ticket;
  }

  async crear(ticketId: number, datos: CreateComentarioDto, usuario: UsuarioActual) {
    await this.obtenerTicketValidado(ticketId, usuario);

    return this.prisma.comentario.create({
      data: {
        ticket_id: ticketId,
        usuario_id: usuario.id,
        contenido: datos.contenido,
        created_at: new Date(),
      },
      select: {
        id: true,
        ticket_id: true,
        contenido: true,
        created_at: true,
        usuario: {
          select: {
            id: true,
            nombre: true,
            rol: true,
          },
        },
      },
    });
  }

  async listarPorTicket(ticketId: number, usuario: UsuarioActual) {
    await this.obtenerTicketValidado(ticketId, usuario);

    return this.prisma.comentario.findMany({
      where: { ticket_id: ticketId },
      orderBy: { created_at: 'asc' },
      select: {
        id: true,
        ticket_id: true,
        contenido: true,
        created_at: true,
        usuario: {
          select: {
            id: true,
            nombre: true,
            rol: true,
          },
        },
      },
    });
  }
}