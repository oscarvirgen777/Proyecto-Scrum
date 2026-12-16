import { Module } from "@nestjs/common";
import { NotificacionesService } from "./notificaciones.service";
import { NotificacionesGateway } from "./notificaciones.gateway";

@Module({
    providers: [NotificacionesService, NotificacionesGateway],
    exports: [NotificacionesService],
})
export class NotificacionesModule {}