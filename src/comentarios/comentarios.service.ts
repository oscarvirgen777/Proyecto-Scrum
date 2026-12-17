
import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { Rol } from '../generated/prisma/enums.js';
import { CreateComentarioDto } from './dto/create-comentario.dto.js';
import { NotificacionesService } from '../notificaciones/notificaciones.service.js';

type UsuarioActual = {
  id: number;
  role: Rol;
};

@Injectable()
export class ComentariosService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notificacionesService: NotificacionesService,
  ) {}

  private async obtenerTicketValidado(
    ticketId: number,
    usuario: UsuarioActual,
  ) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { id: ticketId },
      select: {
        id: true,
        titulo: true,
        usuario_id: true,
        agente_id: true,
      },
    });

    if (!ticket) {
      throw new NotFoundException(
        `No se encontró el ticket con id ${ticketId}`,
      );
    }

    if (
      usuario.role === Rol.EMPLEADO &&
      ticket.usuario_id !== usuario.id
    ) {
      throw new ForbiddenException(
        'Un empleado solo puede interactuar con comentarios de sus propios tickets',
      );
    }

    return ticket;
  }

  async crear(
    ticketId: number,
    datos: CreateComentarioDto,
    usuario: UsuarioActual,
  ) {
    // 1. Validar el ticket y obtener sus participantes.
    const ticket = await this.obtenerTicketValidado(ticketId, usuario);

    // 2. Guardar primero el comentario en la base de datos.
    const comentario = await this.prisma.comentario.create({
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

    // 3. Notificar después de guardar el comentario.
    // El servicio de notificaciones maneja sus propios errores.
   await this.notificacionesService.notificarNuevoComentario({
      ticketId: ticket.id,
      tituloTicket: ticket.titulo,
      creadorId: ticket.usuario_id,
      agenteId: ticket.agente_id,
      autorId: usuario.id,
      autorNombre: comentario.usuario.nombre,
      contenidoComentario: comentario.contenido,
    });

    // 4. Devolver el comentario guardado.
    return comentario;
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
