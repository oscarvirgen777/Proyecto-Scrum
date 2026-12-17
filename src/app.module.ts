import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { CategoriasModule } from './categorias/categorias.module.js';
import { TicketsModule } from './tickets/tickets.module.js';
import { NotificacionesModule } from './notificaciones/notificaciones.module.js';
import { ComentariosModule } from './comentarios/comentarios.module.js';
import { MetricasModule } from './metricas/metricas.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UsuariosModule,
    CategoriasModule,
    TicketsModule,
    NotificacionesModule,
    ComentariosModule,
    MetricasModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
