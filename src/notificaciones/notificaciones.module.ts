import { Module } from "@nestjs/common";
import { NotificacionesService } from "./notificaciones.service.js";
import { NotificacionesGateway } from "./notificaciones.gateway.js";

@Module({
    providers: [NotificacionesService, NotificacionesGateway],
    exports: [NotificacionesService],
})
export class NotificacionesModule {}