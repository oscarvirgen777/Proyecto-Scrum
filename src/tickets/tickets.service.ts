
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { NotificacionesService } from '../notificaciones/notificaciones.service.js';
import { CreateTicketDto } from './dto/create-ticket.dto.js';
import { CambiarEstadoTicketDto } from './dto/cambiar-estado-ticket.dto.js';
import { AsignarTicketDto } from './dto/asignar-ticket.dto.js';
import { EstadoTicket, Rol } from '../generated/prisma/enums.js';

@Injectable()
export class TicketsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notificacionesService: NotificacionesService,
  ) {}

  async create(createTicketDto: CreateTicketDto, usuario_id: number) {
    const categoria = await this.prisma.categoria.findUnique({
      where: { id: createTicketDto.categoriaId },
    });

    if (!categoria) {
      throw new NotFoundException('La categoría no existe');
    }

    return this.prisma.ticket.create({
      data: {
        titulo: createTicketDto.titulo,
        descripcion: createTicketDto.descripcion,
        prioridad: createTicketDto.prioridad,
        categoria_id: createTicketDto.categoriaId,
        usuario_id,
        estado: EstadoTicket.ABIERTO,
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
  }
  async listartodos() {
    return this.prisma.ticket.findMany({
      include: {
        categoria: true,
        usuario: { select: { id: true, nombre: true, email: true } },
        agente: { select: { id: true, nombre: true, email: true } },
      },
      orderBy: { created_at: 'desc' },
    });
  }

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

  
async cambiarEstado(id: number, datos: CambiarEstadoTicketDto) {
  const ticket = await this.buscarPorId(id);

  const transicionesPermitidas: Record<string, EstadoTicket[]> = {
    [EstadoTicket.ABIERTO]: [EstadoTicket.EN_PROCESO],
    [EstadoTicket.EN_PROCESO]: [EstadoTicket.RESUELTO],
    [EstadoTicket.RESUELTO]: [EstadoTicket.CERRADO],
    [EstadoTicket.CERRADO]: [],
  };

  const permitidos = transicionesPermitidas[ticket.estado] ?? [];

  if (!permitidos.includes(datos.estado)) {
    throw new BadRequestException(
      `No se permite cambiar el estado de ${ticket.estado} a ${datos.estado}`,
    );
  }

  const ahora = new Date();

  // 1. Primero guardamos el cambio de estado.
  const ticketActualizado = await this.prisma.ticket.update({
    where: { id },
    data: {
      estado: datos.estado,
      updated_at: ahora,
      ...(datos.estado === EstadoTicket.RESUELTO && {
        resolved_at: ahora,
      }),
      ...(datos.estado === EstadoTicket.CERRADO && {
        closed_at: ahora,
      }),
    },
  });

  // 2. Después intentamos notificar al creador.
  try {
    this.notificacionesService.notificarCambioEstado(
      ticketActualizado.usuario_id,
      ticketActualizado.id,
      ticketActualizado.titulo,
      ticketActualizado.estado,
    );
  } catch (error) {
    // Un fallo de notificación no cancela la actualización.
  }

  return ticketActualizado;
}


  async asignarAgente(id: number, datos: AsignarTicketDto) {
    await this.buscarPorId(id);

    const agente = await this.prisma.usuario.findUnique({
      where: { id: datos.agente_id },
    });

    if (!agente) {
      throw new NotFoundException('El usuario no existe');
    }

    if (agente.rol !== Rol.AGENTE) {
      throw new BadRequestException(
        'Solo se pueden asignar tickets a usuarios con rol AGENTE',
      );
    }

    return this.prisma.ticket.update({
      where: { id },
      data: {
        agente_id: datos.agente_id,
      },
    });
  }

  private async buscarPorId(id: number) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { id },
    });

    if (!ticket) {
      throw new NotFoundException('El ticket no existe');
    }

    return ticket;
  }
}
