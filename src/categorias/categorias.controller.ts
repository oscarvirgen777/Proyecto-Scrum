
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/dto/roles.decorator.js';
import { Rol } from '../generated/prisma/enums.js';

import { CategoriasService } from './categorias.service.js';
import { CreateCategoriaDto } from './dto/crear-categoria.dto.js';
import { UpdateCategoriaDto } from './dto/actualizar-categoria.dto.js';

@Controller('categorias')
@ApiTags('categorias')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class CategoriasController {
  constructor(
    private readonly categoriasService: CategoriasService,
  ) {}

  @Get()
  listar() {
    return this.categoriasService.listar();
  }

  @Post()
  @UseGuards(RolesGuard)
  @Roles(Rol.ADMIN, Rol.AGENTE)
  crear(@Body() datos: CreateCategoriaDto) {
    return this.categoriasService.crear(datos);
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles(Rol.ADMIN, Rol.AGENTE)
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: UpdateCategoriaDto,
  ) {
    return this.categoriasService.actualizar(id, datos);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles(Rol.ADMIN, Rol.AGENTE)
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.categoriasService.eliminar(id);
  }
}
