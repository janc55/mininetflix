import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Serie } from './entities/serie.entity';
import { CreateSerieDto } from './dto/create-serie.dto';
import { UpdateSerieDto } from './dto/update-serie.dto';

@Injectable()
export class SeriesService {
  constructor(
    @InjectRepository(Serie)
    private readonly serieRepository: Repository<Serie>,
  ) {}

  create(createSerieDto: CreateSerieDto) {
    const serie = this.serieRepository.create(createSerieDto);
    return this.serieRepository.save(serie);
  }

  findAll() {
    return this.serieRepository.find({ relations: ['episodios'] });
  }

  async findOne(id: string) {
    const serie = await this.serieRepository.findOne({
      where: { id },
      relations: ['episodios'],
    });
    if (!serie) {
      throw new NotFoundException(`Serie with ID ${id} not found`);
    }
    return serie;
  }

  async update(id: string, updateSerieDto: UpdateSerieDto) {
    const serie = await this.serieRepository.preload({
      id,
      ...updateSerieDto,
    });
    if (!serie) {
      throw new NotFoundException(`Serie with ID ${id} not found`);
    }
    return this.serieRepository.save(serie);
  }

  async remove(id: string) {
    const serie = await this.findOne(id);
    return this.serieRepository.remove(serie);
  }
}
