import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  MinLength,
  MaxLength,
} from 'class-validator';

export enum RolRegistro {
  ADMIN = 'ADMIN',
  AGENTE = 'AGENTE',
  EMPLEADO = 'EMPLEADO',
}

export class CrearUsuarioDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nombre!: string;

  @IsEmail()
  @MaxLength(255)
  email!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(72)
  password!: string;

  @IsEnum(RolRegistro)
  rol!: RolRegistro;
}
