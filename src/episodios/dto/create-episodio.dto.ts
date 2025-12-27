import { IsString, IsNotEmpty, IsInt, IsUUID, Min } from 'class-validator';

export class CreateEpisodioDto {
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @IsInt()
  @Min(1)
  duracion: number;

  @IsInt()
  @Min(1)
  numeroCapitulo: number;

  @IsUUID()
  @IsNotEmpty()
  serieId: string;
}
