import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private repo: Repository<Category>,
  ) {}

  create(dto: Partial<Category>) {
    return this.repo.save(dto);
  }

  findAll() {
    return this.repo.find({ relations: ['flowers'] });
  }

  findOne(id: string) {
    return this.repo.findOne({ where: { id }, relations: ['flowers'] });
  }

  update(id: string, dto: Partial<Category>) {
    return this.repo.update(id, dto);
  }

  remove(id: string) {
    return this.repo.delete(id);
  }
}
