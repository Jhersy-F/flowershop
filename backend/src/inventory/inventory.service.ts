import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inventory } from './entities/inventory.entity';

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(Inventory)
    private repo: Repository<Inventory>,
  ) {}

  create(dto: Partial<Inventory>) {
    return this.repo.save(dto);
  }

  findAll() {
    return this.repo.find({ relations: ['flower', 'branch'] });
  }

  findOne(id: string) {
    return this.repo.findOne({ where: { id }, relations: ['flower', 'branch'] });
  }

  findByBranch(branchId: string) {
    return this.repo.find({ where: { branch: { id: branchId } }, relations: ['flower'] });
  }

  async update(id: string, dto: Partial<Inventory>) {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  remove(id: string) {
    return this.repo.delete(id);
  }
}
