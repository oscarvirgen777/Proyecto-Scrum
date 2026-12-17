import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EstadoTicket } from '../generated/prisma/enums';

@Injectable()
export class MetricasService {
  constructor(private readonly prisma: PrismaService) {}

  async obtenerMetricas() {

    const [ticketsPorCategoriaDb, ticketsPorEstadoDb, todasLasCategorias] =
      await Promise.all([
        this.prisma.ticket.groupBy({
          by: ['categoria_id'],
          _count: {
            id: true,
          },
        }),
        this.prisma.ticket.groupBy({
          by: ['estado'],
          _count: {
            id: true,
          },
        }),
    
        this.prisma.categoria.findMany({
          select: {
            id: true,
            nombre: true,
            orden: true,
          },
          orderBy: {
            orden: 'asc',
          },
        }),
      ]);


    const conteoCategoriaMap = new Map(
      ticketsPorCategoriaDb.map((item) => [item.categoria_id, item._count.id]),
    );

    const conteoEstadoMap = new Map(
      ticketsPorEstadoDb.map((item) => [item.estado, item._count.id]),
    );


    const porCategoria = todasLasCategorias.map((cat) => ({
      categoria_id: cat.id,
      nombre: cat.nombre,
      orden: cat.orden,
      total: conteoCategoriaMap.get(cat.id) ?? 0,
    }));

    const porEstado = Object.values(EstadoTicket).map((estado) => ({
      estado,
      total: conteoEstadoMap.get(estado) ?? 0,
    }));

    return {
      porCategoria,
      porEstado,
    };
  }
}
