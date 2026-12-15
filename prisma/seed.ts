
import bcrypt from 'bcrypt';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { Rol } from '../src/generated/prisma/enums.js';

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
  ];

  for (const usuario of usuarios) {
    await prisma.usuario.upsert({
      where: { email: usuario.email },
      update: {
        nombre: usuario.nombre,
        rol: usuario.rol,
        activo: true,
        password_hash: passwordHash,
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
      where: { nombre: categoria.nombre },
    });

    if (existente) {
      await prisma.categoria.update({
        where: { id: existente.id },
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
