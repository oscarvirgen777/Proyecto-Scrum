import { ApiProperty } from '@nestjs/swagger';
import { EstadoTicket } from '../../generated/prisma/enums.js';

export class MetricaEstadoDto {
  @ApiProperty({
    enum: EstadoTicket,
    example: EstadoTicket.ABIERTO,
    description: 'Estado del ticket.',
  })
  estado: EstadoTicket;

  @ApiProperty({
    example: 3,
    description: 'Cantidad de tickets que tienen este estado.',
    minimum: 0,
  })
  total: number;
}
