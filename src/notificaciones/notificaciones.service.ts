
import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { NotificacionesGateway } from './notificaciones.gateway.js';

@Injectable()
export class NotificacionesService {
  private readonly logger = new Logger(NotificacionesService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly notificacionesGateway: NotificacionesGateway,
  ) {}

  // Crear y guardar la notificación antes de enviarla por Socket.IO.
  async notificarUsuario(
    usuarioId: number,
    evento: string,
    payload: unknown,
    ticketId?: number,
  ): Promise<void> {
    try {
      const datos = payload as {
        mensaje?: string;
      };

      // Guardar la notificación en PostgreSQL.
      const notificacion = await this.prisma.notificacion.create({
        data: {
          usuario_id: usuarioId,
          ticket_id: ticketId ?? null,
          tipo: evento,
          mensaje: datos.mensaje ?? 'Tienes una nueva notificación',
          leido: false,
          created_at: new Date(),
        },
      });

      // Enviar la notificación al usuario conectado.
      this.notificacionesGateway.enviarAUsuario(
        usuarioId,
        evento,
        {
          ...((payload && typeof payload === 'object')
            ? payload as Record<string, unknown>
            : {}),
          notificacionId: notificacion.id,
        },
      );
    } catch (error) {
      const detalle =
        error instanceof Error ? error.message : String(error);

      this.logger.error(
        `Fallo al guardar o notificar al usuario ${usuarioId}: ${detalle}`,
      );
    }
  }

  // Notificar cuando cambia el estado de un ticket.
  async notificarCambioEstado(
    usuarioId: number,
    ticketId: number,
    tituloTicket: string,
    nuevoEstado: string,
  ): Promise<void> {
    await this.notificarUsuario(
      usuarioId,
      'ticketEstadoActualizado',
      {
        ticketId,
        titulo: tituloTicket,
        nuevoEstado,
        mensaje: `El estado de tu ticket "${tituloTicket}" cambió a ${nuevoEstado}`,
        fecha: new Date(),
      },
      ticketId,
    );
  }

  // Notificar cuando se agrega un comentario.
  async notificarNuevoComentario(params: {
    ticketId: number;
    tituloTicket: string;
    creadorId: number;
    agenteId: number | null;
    autorId: number;
    autorNombre: string;
    contenidoComentario: string;
  }): Promise<void> {
    const destinatarios = new Set<number>([params.creadorId]);

    if (params.agenteId) {
      destinatarios.add(params.agenteId);
    }

    // No notificar al usuario que escribió el comentario.
    destinatarios.delete(params.autorId);

    for (const usuarioId of destinatarios) {
      await this.notificarUsuario(
        usuarioId,
        'nuevoComentarioTicket',
        {
          ticketId: params.ticketId,
          titulo: params.tituloTicket,
          autorComentario: params.autorNombre,
          contenido: params.contenidoComentario,
          mensaje: `${params.autorNombre} comentó en el ticket "${params.tituloTicket}"`,
          fecha: new Date(),
        },
        params.ticketId,
      );
    }
  }
}
