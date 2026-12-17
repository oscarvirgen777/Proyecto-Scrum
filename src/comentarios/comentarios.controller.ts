import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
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
import { ComentariosService } from './comentarios.service.js';
import { CreateComentarioDto } from './dto/create-comentario.dto.js';

@ApiTags('comentarios')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tickets/:ticketId/comentarios')
export class ComentariosController {
  constructor(private readonly comentariosService: ComentariosService) {}

  @Post()
  @Roles(Rol.ADMIN, Rol.AGENTE, Rol.EMPLEADO)
  @ApiOperation({ summary: 'Añadir un comentario a un ticket' })
  crear(
    @Param('ticketId', ParseIntPipe) ticketId: number,
    @Body() datos: CreateComentarioDto,
    @Request() req: { user: { id: number; role: Rol } },
  ) {
    return this.comentariosService.crear(ticketId, datos, req.user);
  }

  @Get()
  @Roles(Rol.ADMIN, Rol.AGENTE, Rol.EMPLEADO)
  listarpropios(@Param('ticketId', ParseIntPipe) ticketId: number, @Request() req: { user: { id: number; role: Rol } }) {
    return this.comentariosService.listarPorTicket(ticketId, req.user);
  }
  @ApiOperation({ summary: 'Ver el historial de comentarios de un ticket' })
  listar(
    @Param('ticketId', ParseIntPipe) ticketId: number,
    @Request() req: { user: { id: number; role: Rol } },
  ) {
    return this.comentariosService.listarPorTicket(ticketId, req.user);
  }
}