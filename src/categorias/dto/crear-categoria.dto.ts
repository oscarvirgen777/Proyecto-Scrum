import { ApiProperty } from "@nestjs/swagger";
import { IsDateString, IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator'

export class CreateCategoriaDto {
    @ApiProperty({example: 3})
    @IsInt({message:'Se esperaba un numero entero' })
    @IsNotEmpty({message: 'Este campo no puede estar vacio'})
    orden: number;

    @ApiProperty({example: 'Hardware'})
    @IsString({message: 'Se esperaba texto'})
    @IsNotEmpty({message: 'Este campo no puede estar vacio'})
    nombre: string;

    @ApiProperty({example: 'Problemas con equipos, computadoras y periféricos'})
    @IsString({message:' Se esperaba texto'})
    @IsOptional()
    descripcion: string;

    @ApiProperty({example: '2026-12-15T14:55:00Z'})
    @IsNotEmpty({message: 'Este campo es obligatorio'})
    @IsDateString()
    created_at: string
}