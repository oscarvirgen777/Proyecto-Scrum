
import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsPositive } from 'class-validator';

export class AsignarTicketDto {
  @ApiProperty({ example: 2, description: 'ID del agente' })
  @IsInt()
  @IsPositive()
  agente_id!: number;
}
