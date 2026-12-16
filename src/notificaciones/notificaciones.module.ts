import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { NotificacionesService } from "./notificaciones.service";
import { NotificacionesGateway } from "./notificaciones.gateway";

@Module({
    imports: [AuthModule],
    providers: [NotificacionesService, NotificacionesGateway],
    exports: [NotificacionesService],
})
export class NotificacionesModule {}