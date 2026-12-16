import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsString,
  MaxLength,
} from 'class-validator';
import { Prioridad } from '../../generated/prisma/enums.js';

export class CreateTicketDto {
  @ApiProperty({ example: 'Problema con el equipo' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  titulo: string;

  @ApiProperty({ example: 'El equipo no enciende correctamente' })
  @IsString()
  @IsNotEmpty()
  descripcion: string;

  @ApiProperty({ enum: Prioridad, example: Prioridad.MEDIA })
  @IsEnum(Prioridad)
  prioridad: Prioridad;

  @ApiProperty({ example: 1 })
  @IsInt()
  categoriaId: number;
}
