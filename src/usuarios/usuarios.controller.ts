import { Body, Controller, Post } from '@nestjs/common';
import { CrearUsuarioDto } from './dto/crear-usuario.dto';
import { UsuariosService } from './usuarios.service';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post()
  crear(@Body() datos: CrearUsuarioDto) {
    return this.usuariosService.crearUsuario(datos);
  }
}
