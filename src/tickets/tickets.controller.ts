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

type AuthenticatedRequest = Request & { user: { id: number } };

@ApiTags('tickets')
@ApiBearerAuth()
@Controller('tickets')
@UseGuards(JwtAuthGuard)
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get()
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
}
