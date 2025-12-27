import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Episodio } from './entities/episodio.entity';
import { CreateEpisodioDto } from './dto/create-episodio.dto';
import { UpdateEpisodioDto } from './dto/update-episodio.dto';
import { SeriesService } from '../series/series.service';

@Injectable()
export class EpisodiosService {
  constructor(
    @InjectRepository(Episodio)
    private readonly episodioRepository: Repository<Episodio>,
    private readonly seriesService: SeriesService,
  ) { }

  async create(createEpisodioDto: CreateEpisodioDto) {
    // Validate that serie exists
    try {
      await this.seriesService.findOne(createEpisodioDto.serieId);
    } catch {
      throw new BadRequestException('Serie ID does not exist');
    }

    const episodio = this.episodioRepository.create({
      ...createEpisodioDto,
      serie: { id: createEpisodioDto.serieId }
    });
    return this.episodioRepository.save(episodio);
  }

  findAll() {
    return this.episodioRepository.find({ relations: ['serie'] });
  }

  async findOne(id: string) {
    const episodio = await this.episodioRepository.findOne({
      where: { id },
      relations: ['serie'],
    });
    if (!episodio) {
      throw new NotFoundException(`Episodio with ID ${id} not found`);
    }
    return episodio;
  }

  async update(id: string, updateEpisodioDto: UpdateEpisodioDto) {
    if (updateEpisodioDto.serieId) {
      try {
        await this.seriesService.findOne(updateEpisodioDto.serieId);
      } catch {
        throw new BadRequestException('Serie ID does not exist');
      }
    }
    const episodio = await this.episodioRepository.preload({
      id,
      ...updateEpisodioDto,
      serie: updateEpisodioDto.serieId ? { id: updateEpisodioDto.serieId } : undefined,
    });
    if (!episodio) {
      throw new NotFoundException(`Episodio with ID ${id} not found`);
    }
    return this.episodioRepository.save(episodio);
  }

  async remove(id: string) {
    const episodio = await this.findOne(id);
    return this.episodioRepository.remove(episodio);
  }
}
