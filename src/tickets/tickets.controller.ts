import { Controller,
  Post,
   Body,
    Request,
    UseGuards,
} from '@nestjs/common'
import { TicketsService } from './tickets.service.js'
import { CreateTicketDto } from './dto/create-ticket.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'
import { UpdateTicketDto } from './dto/update-ticket.dto.js';
import { RolesGuard } from '../auth/guards/roles.guard.js'
import { Roles } from '../auth/dto/roles.decorator.js'
import { ApiOperation,
         ApiTags,
         ApiBearerAuth } from '@nestjs/swagger'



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
