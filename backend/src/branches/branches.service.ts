import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Branch } from './entities/branch.entity';

@Injectable()
export class BranchesService {
  constructor(
    @InjectRepository(Branch)
    private branchesRepository: Repository<Branch>,
  ) {}

  create(createBranchDto: Partial<Branch>) {
    return this.branchesRepository.save(createBranchDto);
  }

  findAll() {
    return this.branchesRepository.find();
  }

  findOne(id: string) {
    return this.branchesRepository.findOne({ where: { id } });
  }

  update(id: string, updateBranchDto: Partial<Branch>) {
    return this.branchesRepository.update(id, updateBranchDto);
  }

  async remove(id: string) {
    return this.branchesRepository.delete(id);
  }
}
