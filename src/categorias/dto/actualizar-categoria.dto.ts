import { IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class ActualizarCategoriaDto {
  @IsOptional()
  @IsInt()
  @Min(0)
  orden?: number;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  descripcion?: string;
}
