import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: { origin: '*' },
})
export class NotificacionesGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(NotificacionesGateway.name);

  handleConnection(client: Socket) {
    const userId = client.handshake.query.userId;
    if (userId) {
      const room = `usuario_${userId}`;
      client.join(room);
      this.logger.log(`Cliente ${client.id} conectado a la sala ${room}`);
    }
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Cliente desconectado: ${client.id}`);
  }

  // Método reutilizable para cualquier tipo de evento
  enviarAUsuario(usuarioId: number, evento: string, payload: unknown): void {
    try {
      const room = `usuario_${usuarioId}`;
      this.server.to(room).emit(evento, payload);
      this.logger.log(`Evento "${evento}" enviado a ${room}`);
    } catch (error) {
      const detalle = error instanceof Error ? error.message : String(error);
      this.logger.error(`Error al emitir evento "${evento}": ${detalle}`);
    }
  }
}
