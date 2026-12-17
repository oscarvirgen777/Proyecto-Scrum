
import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class NotificacionesGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(NotificacionesGateway.name);

  constructor(private readonly jwtService: JwtService) {}

  // Validar el usuario cuando se conecta
  async handleConnection(client: Socket): Promise<void> {
    this.logger.log(`Nueva conexión: ${client.id}`);

    try {
      // Obtener el token JWT
      const authorization = client.handshake.headers.authorization;

      const token =
        client.handshake.auth?.token ||
        (typeof authorization === 'string'
          ? authorization.replace(/^Bearer\s+/i, '')
          : undefined);

      if (!token || typeof token !== 'string') {
        this.logger.warn('Conexión rechazada: falta el token JWT');
        client.disconnect(true);
        return;
      }

      // Validar el token
      const payload = await this.jwtService.verifyAsync(token);

      // Obtener el ID del usuario desde el JWT
      const usuarioId = Number(payload.sub);

      if (!Number.isInteger(usuarioId) || usuarioId <= 0) {
        this.logger.warn('Conexión rechazada: ID de usuario inválido');
        client.disconnect(true);
        return;
      }

      // Unir al usuario a su sala privada
      const room = `usuario_${usuarioId}`;

      await client.join(room);

      // Guardar el ID autenticado en la conexión
      client.data.usuarioId = usuarioId;

      this.logger.log(
        `Usuario ${usuarioId} conectado a la sala ${room}`,
      );
    } catch (error) {
      this.logger.warn('Conexión rechazada: token JWT inválido');

      this.logger.error(
        error instanceof Error ? error.message : String(error),
      );

      client.disconnect(true);
    }
  }

  // Registrar cuando un usuario se desconecta
  handleDisconnect(client: Socket): void {
    this.logger.log(`Cliente desconectado: ${client.id}`);
  }

  // Enviar una notificación a un usuario específico
  enviarAUsuario(
    usuarioId: number,
    evento: string,
    payload: unknown,
  ): void {
    try {
      if (!this.server) {
        this.logger.warn('Servidor Socket.IO todavía no está disponible');
        return;
      }

      const room = `usuario_${usuarioId}`;

      this.server.to(room).emit(evento, payload);

      this.logger.log(
        `Evento "${evento}" enviado a la sala ${room}`,
      );
    } catch (error) {
      const detalle =
        error instanceof Error ? error.message : String(error);

      this.logger.error(
        `Error al emitir evento "${evento}": ${detalle}`,
      );
    }
  }
}
