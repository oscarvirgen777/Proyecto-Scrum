import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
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

interface AuthenticatedRequest {
  user: {
    id: number;
    rol: string;
  };
}

@ApiTags('tickets')
@ApiBearerAuth()
@Controller('tickets')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get()
  @Roles (Rol.ADMIN, Rol.AGENTE)
  @ApiOperation({ summary: 'Listar todos los tickets' })
  listartodos() {
    return this.ticketsService.listartodos();
  }

  @Get('propios')
  @Roles(Rol.ADMIN, Rol.AGENTE, Rol.EMPLEADO)
  @ApiOperation({ summary: 'Listar tickets propios del usuario autenticado' })
  listarPropios(@Req() req: AuthenticatedRequest) {
    return this.ticketsService.listarPropios(req.user.id);
  }

  @Get(':id')
  consultarPropio(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.ticketsService.consultarPropio(id, req.user.id);
  }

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
  @Roles(Rol.AGENTE, Rol.ADMIN)
  @ApiOperation({ summary: 'Cambiar el estado de un ticket' })
  cambiarEstado(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: CambiarEstadoTicketDto,
  ) {
    return this.ticketsService.cambiarEstado(id, datos);
  }

  @Patch(':id/asignar')
  @Roles(Rol.ADMIN, Rol.AGENTE)
  @ApiOperation({ summary: 'Asignar un ticket a un agente' })
  asignarAgente(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: AsignarTicketDto,
  ) {
    return this.ticketsService.asignarAgente(id, datos);
  }
}
