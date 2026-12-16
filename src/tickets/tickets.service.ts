import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateTicketDto } from './DTO/create.ticket.dto.js';
import { updateTicketDto } from './DTO/update.ticket.dto.js';
import { EstadoTicket } from '../generated/prisma/enums.js';

@Injectable()
export class TicketsService {
  constructor(private readonly prisma: PrismaService) {} 

async create(createTicketDto: CreateTicketDto, usuario_id: number){
    const categoria = await this.prisma.categoria.findUnique({
        where: {id: createTicketDto.categoriaId} 
    })
    if (!categoria) {
  throw new NotFoundException('La categoría no existe');
}
return this.prisma.ticket.create({
    data: {
        ... createTicketDto,
        usuario_id,
        estado: EstadoTicket.ABIERTO

    }
})
}

}
