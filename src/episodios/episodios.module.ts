import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Episodio } from './entities/episodio.entity';
import { EpisodiosService } from './episodios.service';
import { EpisodiosController } from './episodios.controller';
import { SeriesModule } from '../series/series.module';
import { AuthModule } from '../auth/auth.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Episodio]),
        SeriesModule,
        AuthModule
    ],
    controllers: [EpisodiosController],
    providers: [EpisodiosService],
})
export class EpisodiosModule { }
