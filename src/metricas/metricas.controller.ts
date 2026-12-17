import { Controller, Get, UseGuards } from '@nestjs/common';
import { MetricasService } from './metricas.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/dto/roles.decorator';
import { Rol } from '../generated/prisma/enums';
import { ApiBearerAuth,
   ApiTags,
   ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
 } from '@nestjs/swagger';



@ApiTags ('metricas')
@ApiBearerAuth()
@Controller('metricas')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MetricasController {
  constructor(private readonly metricasService: MetricasService) {}

   @Get()
  @Roles(Rol.ADMIN, Rol.AGENTE)
  @ApiOperation({
    summary: 'Consultar métricas de tickets',
    description:
      'Obtiene el volumen de tickets por categoría y la cantidad de tickets agrupados por estado. Disponible únicamente para administradores y agentes.',
  })
  @ApiOkResponse({
    description: 'Métricas de tickets obtenidas correctamente.',
  })
  @ApiUnauthorizedResponse({
    description: 'No se proporcionó un token JWT válido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para consultar las métricas.',
  })
  async obtenerMetricas() {
    return this.metricasService.obtenerMetricas();
  }
}