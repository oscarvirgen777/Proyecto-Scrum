import { ApiProperty } from '@nestjs/swagger';

export class MetricaCategoriaDto {
  @ApiProperty({ example: 1, description: 'Identificador de la categoría.' })
  categoria_id: number;

  @ApiProperty({ example: 'Hardware', description: 'Nombre de la categoría.' })
  nombre: string;

  @ApiProperty({ example: 1, description: 'Orden de la categoría.' })
  orden: number;

  @ApiProperty({
    example: 5,
    description: 'Cantidad de tickets de esta categoría.',
    minimum: 0,
  })
  total: number;
}
