import { Injectable, Logger } from '@nestjs/common';
import { NotificacionesGateway } from './notificaciones.gateway.js';

@Injectable()
export class NotificacionesService {
  private readonly logger = new Logger(NotificacionesService.name);

  constructor(private readonly notificacionesGateway: NotificacionesGateway) {}

  // Método base reutilizable por cualquier módulo
  notificarUsuario(usuarioId: number, evento: string, payload: unknown): void {
    try {
      this.notificacionesGateway.enviarAUsuario(usuarioId, evento, payload);
    } catch (error) {
      const detalle = error instanceof Error ? error.message : String(error);
      this.logger.error(`Fallo al notificar al usuario ${usuarioId}: ${detalle}`);
    }
  }

  // Caso 1: Listo para que TicketsService lo invoque
  notificarCambioEstado(
    usuarioId: number,
    ticketId: number,
    tituloTicket: string,
    nuevoEstado: string,
  ): void {
    this.notificarUsuario(usuarioId, 'ticketEstadoActualizado', {
      ticketId,
      titulo: tituloTicket,
      nuevoEstado,
      mensaje: `El estado de tu ticket "${tituloTicket}" cambió a ${nuevoEstado}`,
      fecha: new Date(),
    });
  }

  // Caso 2: Listo para que ComentariosService lo invoque
  notificarNuevoComentario(params: {
    ticketId: number;
    tituloTicket: string;
    creadorId: number;
    agenteId: number | null;
    autorId: number;
    autorNombre: string;
    contenidoComentario: string;
  }): void {
    const destinatarios = new Set<number>([params.creadorId]);
    if (params.agenteId) destinatarios.add(params.agenteId);
    destinatarios.delete(params.autorId); // No notificar al mismo que comentó

    for (const usuarioId of destinatarios) {
      this.notificarUsuario(usuarioId, 'nuevoComentarioTicket', {
        ticketId: params.ticketId,
        titulo: params.tituloTicket,
        autorComentario: params.autorNombre,
        contenido: params.contenidoComentario,
        mensaje: `${params.autorNombre} comentó en el ticket "${params.tituloTicket}"`,
        fecha: new Date(),
      });
    }
  }
}
