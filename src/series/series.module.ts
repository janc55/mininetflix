import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Serie } from './entities/serie.entity';
import { SeriesService } from './series.service';
import { SeriesController } from './series.controller';
import { AuthModule } from '../auth/auth.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Serie]),
        AuthModule
    ],
    controllers: [SeriesController],
    providers: [SeriesService],
    exports: [SeriesService, TypeOrmModule],
})
export class SeriesModule { }
