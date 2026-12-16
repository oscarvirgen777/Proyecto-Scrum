
import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';

import {
  ApiBearerAuth,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/dto/roles.decorator.js';
import { Rol } from '../generated/prisma/enums.js';

import { TicketsService } from './tickets.service.js';

import { CreateTicketDto } from './dto/create-ticket.dto.js';
import { CambiarEstadoTicketDto } from './dto/cambiar-estado-ticket.dto.js';
import { AsignarTicketDto } from './dto/asignar-ticket.dto.js';

@ApiTags('tickets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tickets')
export class TicketsController {
  constructor(
    private readonly ticketsService: TicketsService,
  ) {}

  @Post()
  @Roles(Rol.ADMIN, Rol.AGENTE, Rol.EMPLEADO)
  @ApiOperation({ summary: 'Crear un ticket' })
  create(
    @Body() datos: CreateTicketDto,
    @Request() req: { user: { id: number } },
  ) {
    return this.ticketsService.create(datos, req.user.id);
  }

  @Patch(':id/estado')
  @Roles(Rol.AGENTE)
  @ApiOperation({ summary: 'Cambiar el estado de un ticket' })
  cambiarEstado(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: CambiarEstadoTicketDto,
  ) {
    return this.ticketsService.cambiarEstado(id, datos);
  }

  @Patch(':id/asignar')
  @Roles(Rol.ADMIN)
  @ApiOperation({ summary: 'Asignar un ticket a un agente' })
  asignarAgente(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: AsignarTicketDto,
  ) {
    return this.ticketsService.asignarAgente(id, datos);
  }
}
