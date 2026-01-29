import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Flower } from './entities/flower.entity';

@Injectable()
export class FlowersService {
  constructor(
    @InjectRepository(Flower)
    private repo: Repository<Flower>,
  ) {}

  create(dto: Partial<Flower>) {
    return this.repo.save(dto);
  }

  findAll() {
    return this.repo.find({ relations: ['category', 'inventory'] });
  }

  findOne(id: string) {
    return this.repo.findOne({ where: { id }, relations: ['category', 'inventory'] });
  }

  update(id: string, dto: Partial<Flower>) {
    return this.repo.update(id, dto);
  }

  remove(id: string) {
    return this.repo.delete(id);
  }
}
