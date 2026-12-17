import 'dotenv/config';
import bcrypt from 'bcrypt';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import {
  Rol,
  EstadoTicket,
  Prioridad,
} from '../src/generated/prisma/enums.js';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('No se encontró DATABASE_URL en el archivo .env');
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Iniciando seed...');

  // ==========================================
  // 1. USUARIOS DE PRUEBA
  // ==========================================

  const passwordHash = await bcrypt.hash('HelpDesk123!', 10);

  const usuarios = [
    {
      nombre: 'Administrador de prueba',
      email: 'admin@helpdesk.com',
      rol: Rol.ADMIN,
    },
    {
      nombre: 'Agente de prueba',
      email: 'agente@helpdesk.com',
      rol: Rol.AGENTE,
    },
    {
      nombre: 'Empleado de prueba',
      email: 'empleado@helpdesk.com',
      rol: Rol.EMPLEADO,
    },
    {
      nombre: 'Empleado de prueba 2',
      email: 'empleado123@helpdesk.com',
      rol: Rol.EMPLEADO,
      
    },
  ];

  for (const usuario of usuarios) {
    await prisma.usuario.upsert({
      where: {
        email: usuario.email,
      },
      update: {
        nombre: usuario.nombre,
        rol: usuario.rol,
        activo: true,
      },
      create: {
        ...usuario,
        password_hash: passwordHash,
        activo: true,
        created_at: new Date(),
      },
    });

    console.log(`Usuario preparado: ${usuario.email}`);
  }

  // ==========================================
  // 2. CATEGORÍAS INICIALES
  // ==========================================

  const categorias = [
    {
      orden: 1,
      nombre: 'Hardware',
      descripcion: 'Problemas con equipos, computadoras y periféricos.',
    },
    {
      orden: 2,
      nombre: 'Software',
      descripcion: 'Errores en programas y aplicaciones.',
    },
    {
      orden: 3,
      nombre: 'Redes',
      descripcion: 'Problemas de conexión y acceso a internet.',
    },
    {
      orden: 4,
      nombre: 'Accesos y cuentas',
      descripcion: 'Problemas con usuarios, contraseñas y permisos.',
    },
    {
      orden: 5,
      nombre: 'Correo electrónico',
      descripcion: 'Incidencias relacionadas con el correo institucional.',
    },
  ];

  for (const categoria of categorias) {
    const existente = await prisma.categoria.findFirst({
      where: {
        nombre: categoria.nombre,
      },
    });

    if (existente) {
      await prisma.categoria.update({
        where: {
          id: existente.id,
        },
        data: {
          orden: categoria.orden,
          descripcion: categoria.descripcion,
        },
      });
    } else {
      await prisma.categoria.create({
        data: {
          ...categoria,
          created_at: new Date(),
        },
      });
    }

    console.log(`Categoría preparada: ${categoria.nombre}`);
  }

  // ==========================================
  // 3. TICKETS DE PRUEBA
  // ==========================================

  const admin = await prisma.usuario.findUnique({
    where: { email: 'admin@helpdesk.com' },
  });

  const agente = await prisma.usuario.findUnique({
    where: { email: 'agente@helpdesk.com' },
  });

  const empleado = await prisma.usuario.findUnique({
    where: { email: 'empleado@helpdesk.com' },
  });

  if (!admin || !agente || !empleado) {
    throw new Error('Faltan usuarios para generar los tickets');
  }

  const categoriasDb = await prisma.categoria.findMany({
    where: {
      nombre: {
        in: categorias.map((categoria) => categoria.nombre),
      },
    },
  });

  const categoriaId = (nombre: string): number => {
    const categoria = categoriasDb.find(
      (c) => c.nombre === nombre,
    );

    if (!categoria) {
      throw new Error(`No existe la categoría: ${nombre}`);
    }

    return categoria.id;
  };

  const tickets = [
    {
      titulo: '[DEMO] Computadora no enciende',
      descripcion: 'El equipo no responde al encender.',
      estado: EstadoTicket.ABIERTO,
      prioridad: Prioridad.ALTA,
      categoria: 'Hardware',
    },
    {
      titulo: '[DEMO] Error al abrir aplicación',
      descripcion: 'La aplicación muestra un error al iniciar.',
      estado: EstadoTicket.ABIERTO,
      prioridad: Prioridad.MEDIA,
      categoria: 'Software',
    },
    {
      titulo: '[DEMO] Sin conexión a internet',
      descripcion: 'El ordenador no consigue conectarse.',
      estado: EstadoTicket.ABIERTO,
      prioridad: Prioridad.URGENTE,
      categoria: 'Redes',
    },
    {
      titulo: '[DEMO] Recuperación de contraseña',
      descripcion: 'El usuario necesita recuperar su contraseña.',
      estado: EstadoTicket.EN_PROCESO,
      prioridad: Prioridad.MEDIA,
      categoria: 'Accesos y cuentas',
    },
    {
      titulo: '[DEMO] Impresora sin funcionar',
      descripcion: 'La impresora no responde.',
      estado: EstadoTicket.EN_PROCESO,
      prioridad: Prioridad.BAJA,
      categoria: 'Hardware',
    },
    {
      titulo: '[DEMO] Correo no sincroniza',
      descripcion: 'Los correos nuevos no llegan.',
      estado: EstadoTicket.EN_PROCESO,
      prioridad: Prioridad.ALTA,
      categoria: 'Correo electrónico',
    },
    {
      titulo: '[DEMO] Actualización de software',
      descripcion: 'Se actualizó correctamente la aplicación.',
      estado: EstadoTicket.RESUELTO,
      prioridad: Prioridad.MEDIA,
      categoria: 'Software',
    },
    {
      titulo: '[DEMO] Conexión de red restaurada',
      descripcion: 'Se solucionó el problema de conectividad.',
      estado: EstadoTicket.RESUELTO,
      prioridad: Prioridad.ALTA,
      categoria: 'Redes',
    },
    {
      titulo: '[DEMO] Cuenta desbloqueada',
      descripcion: 'Se restableció el acceso del usuario.',
      estado: EstadoTicket.RESUELTO,
      prioridad: Prioridad.MEDIA,
      categoria: 'Accesos y cuentas',
    },
    {
      titulo: '[DEMO] Ratón reemplazado',
      descripcion: 'Se reemplazó el periférico defectuoso.',
      estado: EstadoTicket.CERRADO,
      prioridad: Prioridad.BAJA,
      categoria: 'Hardware',
    },
    {
      titulo: '[DEMO] Configuración de correo',
      descripcion: 'Se configuró el correo institucional.',
      estado: EstadoTicket.CERRADO,
      prioridad: Prioridad.MEDIA,
      categoria: 'Correo electrónico',
    },
    {
      titulo: '[DEMO] Aplicación reinstalada',
      descripcion: 'Se reinstaló correctamente la aplicación.',
      estado: EstadoTicket.CERRADO,
      prioridad: Prioridad.BAJA,
      categoria: 'Software',
    },
  ];

  const ticketsCreados: number[] = [];

  for (const ticket of tickets) {
    const existente = await prisma.ticket.findFirst({
      where: {
        titulo: ticket.titulo,
        usuario_id: empleado.id,
      },
    });

    const fecha = new Date();

    const registro = existente ?? await prisma.ticket.create({
      data: {
        titulo: ticket.titulo,
        descripcion: ticket.descripcion,
        estado: ticket.estado,
        prioridad: ticket.prioridad,
        categoria_id: categoriaId(ticket.categoria),
        usuario_id: empleado.id,
        agente_id:
          ticket.estado === EstadoTicket.ABIERTO
            ? null
            : agente.id,
        created_at: fecha,
        resolved_at:
          ticket.estado === EstadoTicket.RESUELTO ||
          ticket.estado === EstadoTicket.CERRADO
            ? fecha
            : null,
        closed_at:
          ticket.estado === EstadoTicket.CERRADO
            ? fecha
            : null,
      },
    });

    ticketsCreados.push(registro.id);

    console.log(`Ticket preparado: ${ticket.titulo}`);
  }

  // ==========================================
  // 4. COMENTARIOS DE PRUEBA
  // ==========================================

  const comentarios = [
    {
      ticket: 0,
      autor: empleado.id,
      contenido: 'El problema comenzó esta mañana.',
    },
    {
      ticket: 0,
      autor: agente.id,
      contenido: 'Revisaremos el equipo.',
    },
    {
      ticket: 1,
      autor: empleado.id,
      contenido: 'La aplicación sigue mostrando el error.',
    },
    {
      ticket: 3,
      autor: agente.id,
      contenido: 'Estamos verificando la cuenta.',
    },
    {
      ticket: 4,
      autor: empleado.id,
      contenido: 'La impresora sigue sin responder.',
    },
    {
      ticket: 6,
      autor: agente.id,
      contenido: 'La actualización se completó correctamente.',
    },
    {
      ticket: 7,
      autor: empleado.id,
      contenido: 'Confirmo que ya funciona la conexión.',
    },
    {
      ticket: 9,
      autor: admin.id,
      contenido: 'Incidencia revisada y cerrada.',
    },
  ];

  for (const comentario of comentarios) {
    const ticketId = ticketsCreados[comentario.ticket];

    const existente = await prisma.comentario.findFirst({
      where: {
        ticket_id: ticketId,
        usuario_id: comentario.autor,
        contenido: comentario.contenido,
      },
    });

    if (!existente) {
      await prisma.comentario.create({
        data: {
          ticket_id: ticketId,
          usuario_id: comentario.autor,
          contenido: comentario.contenido,
          created_at: new Date(),
        },
      });
    }

    console.log(`Comentario preparado para ticket ${ticketId}`);
  }

  console.log('12 tickets y 8 comentarios preparados.');
  console.log('Seed ejecutado correctamente.');
}

main()
  .catch((error) => {
    console.error('Error al ejecutar el seed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });