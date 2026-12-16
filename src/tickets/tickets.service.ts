import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateTicketDto } from './dto/create-ticket.dto.js';
import { UpdateTicketDto } from './dto/update-ticket.dto.js';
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
        titulo: createTicketDto.titulo,
        descripcion: createTicketDto.descripcion,
        prioridad: createTicketDto.prioridad,
        categoria_id: createTicketDto.categoriaId,
        usuario_id,
        estado: EstadoTicket.ABIERTO,
        created_at: new Date(),
        updated_at: new Date(),

    }
})
}

}
