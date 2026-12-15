import { PartialType } from "@nestjs/swagger";
import { CreateCategoriaDto } from "./crear-categoria.dto";


export class UpdateCategoriaDto extends PartialType(CreateCategoriaDto) {}