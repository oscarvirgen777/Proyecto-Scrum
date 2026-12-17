import { ApiProperty } from '@nestjs/swagger';
import { MetricaCategoriaDto } from './metrica-categoria.dto.js';
import { MetricaEstadoDto } from './metrica-estado.dto.js';

export class MetricasRespuestaDto {
  @ApiProperty({
    type: [MetricaCategoriaDto],
    description: 'Cantidad de tickets agrupados por categoría.',
  })
  porCategoria: MetricaCategoriaDto[];

  @ApiProperty({
    type: [MetricaEstadoDto],
    description: 'Cantidad de tickets agrupados por estado.',
  })
  porEstado: MetricaEstadoDto[];
}
