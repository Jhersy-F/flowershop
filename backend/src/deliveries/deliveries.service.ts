import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Delivery } from './entities/delivery.entity';

@Injectable()
export class DeliveriesService {
  constructor(
    @InjectRepository(Delivery)
    private repo: Repository<Delivery>,
  ) {}

  create(dto: Partial<Delivery>) {
    return this.repo.save(dto);
  }

  findAll() {
    return this.repo.find({ relations: ['order'] });
  }

  findOne(id: string) {
    return this.repo.findOne({ where: { id }, relations: ['order'] });
  }

  update(id: string, dto: Partial<Delivery>) {
    return this.repo.update(id, dto);
  }
}
