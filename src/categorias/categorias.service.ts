
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

import { UpdateCategoriaDto } from './dto/actualizar-categoria.dto.js';
import { CreateCategoriaDto } from './dto/crear-categoria.dto.js';

@Injectable()
export class CategoriasService {
  constructor(private readonly prisma: PrismaService) {}

  listar() {
    return this.prisma.categoria.findMany({
      orderBy: { orden: 'asc' },
    });
  }

  async crear(datos: CreateCategoriaDto) {
    const nombre = datos.nombre.trim();

    const existente = await this.prisma.categoria.findFirst({
      where: {
        nombre: { equals: nombre, mode: 'insensitive' },
      },
    });

    if (existente) {
      throw new ConflictException(
        'Ya existe una categoría con ese nombre',
      );
    }

    return this.prisma.categoria.create({
      data: { ...datos, nombre, created_at: new Date() },
    });
  }

  async actualizar(id: number, datos: UpdateCategoriaDto) {
    await this.buscarPorId(id);

    if (datos.nombre) {
      const existente = await this.prisma.categoria.findFirst({
        where: {
          nombre: {
            equals: datos.nombre.trim(),
            mode: 'insensitive',
          },
          NOT: { id },
        },
      });

      if (existente) {
        throw new ConflictException(
          'Ya existe una categoría con ese nombre',
        );
      }

      datos.nombre = datos.nombre.trim();
    }

    return this.prisma.categoria.update({
      where: { id },
      data: datos,
    });
  }

  async eliminar(id: number) {
    await this.buscarPorId(id);

    const tickets = await this.prisma.ticket.count({
      where: { categoria_id: id },
    });

    if (tickets > 0) {
      throw new ConflictException(
        'No se puede eliminar una categoría con tickets asociados',
      );
    }

    return this.prisma.categoria.delete({
      where: { id },
    });
  }

  private async buscarPorId(id: number) {
    const categoria = await this.prisma.categoria.findUnique({
      where: { id },
    });

    if (!categoria) {
      throw new NotFoundException('La categoría no existe');
    }

    return categoria;
  }
}
