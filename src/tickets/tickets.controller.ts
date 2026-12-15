import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { TicketsService } from './tickets.service.js';
import { Rol } from '../generated/prisma/enums.js';

type AuthenticatedRequest = Request & { user: { id: number; role: Rol } };

@ApiTags('tickets')
@ApiBearerAuth()
@Controller('tickets')
@UseGuards(JwtAuthGuard)
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get()
  listarVisibles(@Req() req: AuthenticatedRequest) {
    return this.ticketsService.listarVisibles(req.user.id, req.user.role);
  }

  @Get(':id')
  consultarVisible(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.ticketsService.consultarVisible(
      id,
      req.user.id,
      req.user.role,
    );
  }
}
