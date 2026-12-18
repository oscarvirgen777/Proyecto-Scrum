
import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { Rol } from '../generated/prisma/enums.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  // Registrar un nuevo usuario
  async register(registerDto: RegisterDto) {
    const correoNormalizado = registerDto.email.toLowerCase().trim();

    // Verificar si el correo ya existe
    const usuarioExistente = await this.prisma.usuario.findUnique({
      where: { email: correoNormalizado },
    });

    if (usuarioExistente) {
      throw new ConflictException('El correo ya está registrado');
    }

    // Encriptar contraseña
    const passwordHash = await bcrypt.hash(registerDto.password, 10);

    // Crear usuario
const usuario = await this.prisma.usuario.create({
  data: {
    nombre: registerDto.nombre,
    email: correoNormalizado,
    password_hash: passwordHash,
    rol: Rol.EMPLEADO,
    activo: true,
    created_at: new Date(),
  },
});
    // Nunca devolver el hash de la contraseña
    return {
      mensaje: 'Usuario registrado correctamente',
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        correo: usuario.email,
        rol: usuario.rol,
        activo: usuario.activo,
      },
    };
  }

  // Iniciar sesión
  async loginUsuario(loginDto: LoginDto) {
    const correoNormalizado = loginDto.correo.toLowerCase().trim();

    const usuario = await this.prisma.usuario.findUnique({
      where: { email: correoNormalizado },
    });

    if (!usuario) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const passwordValido = await bcrypt.compare(
      loginDto.password,
      usuario.password_hash,
    );

    if (!passwordValido) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = {
      sub: usuario.id,
      correo: usuario.email,
      role: usuario.rol,
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        correo: usuario.email,
        role: usuario.rol,
      },
    };
  }
}
