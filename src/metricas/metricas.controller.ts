import { Controller, Get, UseGuards } from '@nestjs/common';
import { MetricasService } from './metricas.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/dto/roles.decorator';
import { Rol } from '../generated/prisma/enums';

@Controller('metricas')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MetricasController {
  constructor(private readonly metricasService: MetricasService) {}

  @Get()
  @Roles('ADMIN','AGENTE')
  async obtenerMetricas() {
    return this.metricasService.obtenerMetricas();
  }
}
