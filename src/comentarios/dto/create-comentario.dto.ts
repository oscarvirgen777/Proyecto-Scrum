import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateComentarioDto {
  @ApiProperty({
    description: 'Texto del comentario sobre el ticket',
    example: 'Ya revisé el caso, sigo trabajando en ello.',
  })
  @IsString({ message: 'El contenido debe ser un texto' })
  @IsNotEmpty({ message: 'El comentario no puede estar vacío' })
  @MaxLength(2000, { message: 'El comentario no puede pasar de 2000 caracteres' })
  contenido: string;
}