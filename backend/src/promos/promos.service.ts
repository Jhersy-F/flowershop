import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Promo } from './entities/promo.entity';

@Injectable()
export class PromosService {
  constructor(
    @InjectRepository(Promo)
    private repo: Repository<Promo>,
  ) {}

  create(dto: Partial<Promo>) {
    return this.repo.save(dto);
  }

  findAll() {
    return this.repo.find({ relations: ['branch'] });
  }

  findOne(id: string) {
    return this.repo.findOne({ where: { id }, relations: ['branch'] });
  }

  update(id: string, dto: Partial<Promo>) {
    return this.repo.update(id, dto);
  }

  remove(id: string) {
    return this.repo.delete(id);
  }
}
