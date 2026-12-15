import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';
import * as bcrypt from 'bcrypt';
import { CrearUsuarioDto } from './dto/crear-usuario.dto';

@Injectable()
export class UsuariosService {
  private readonly prisma: PrismaClient;

  constructor() {
    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL,
    });
    this.prisma = new PrismaClient({ adapter });
  }

  async crearUsuario(datos: CrearUsuarioDto) {
    const email = datos.email.toLowerCase().trim();

    const usuarioExistente = await this.prisma.usuario.findUnique({
      where: { email },
    });

    if (usuarioExistente) {
      throw new ConflictException('El correo ya está registrado');
    }

    const password_hash = await bcrypt.hash(datos.password, 10);

    return this.prisma.usuario.create({
      data: {
        nombre: datos.nombre,
        email,
        password_hash,
        rol: datos.rol,
        activo: true,
        created_at: new Date(),
      },
      select: {
        id: true,
        nombre: true,
        email: true,
        rol: true,
        activo: true,
        created_at: true,
        updated_at: true,
      },
    });
  }
}
