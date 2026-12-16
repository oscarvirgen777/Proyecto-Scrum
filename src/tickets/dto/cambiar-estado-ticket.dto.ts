
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { EstadoTicket } from '../../generated/prisma/enums.js';

export class CambiarEstadoTicketDto {
  @ApiProperty({
    enum: EstadoTicket,
    example: EstadoTicket.EN_PROCESO,
  })
  @IsEnum(EstadoTicket)
  estado!: EstadoTicket;
}
