import { Controller,Post, Body, Request} from '@nestjs/common'
import { TicketsService } from './tickets.service.js'
import { CreateTicketsDto } from './DTO/create.tickets.dto.js'
import { updateTicketsDto } from './DTO/update.tickets.dto.js'
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'
import { RolesGuard } from '../auth/guards/roles.guard.js'
import { Roles } from '../auth/dto/roles.decorator.js'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'



@ApiTags('tickets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {} 

@Post()
@UseGuards(JwtAuthGuard)
create(@Body() createTicketDto: CreateTicketDto, @Request() req: { user:{id: number}},
) {
  return this.ticketsService.create(createTicketDto, req.user.id);
}
 }
