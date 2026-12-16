
import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Prioridad } from '../../generated/prisma/enums.js';

export class CreateTicketDto {
  @ApiProperty({ example: 'No funciona mi computadora' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  titulo!: string;

  @ApiProperty({
    example: 'La computadora no enciende desde esta mañana.',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  descripcion!: string;

  @ApiProperty({ enum: Prioridad, example: Prioridad.MEDIA })
  @IsEnum(Prioridad)
  prioridad!: Prioridad;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  categoria_id!: number;
}
