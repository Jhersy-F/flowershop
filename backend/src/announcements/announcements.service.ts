import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Announcement } from './entities/announcement.entity';

@Injectable()
export class AnnouncementsService {
  constructor(
    @InjectRepository(Announcement)
    private repo: Repository<Announcement>,
  ) {}

  create(dto: Partial<Announcement>) {
    return this.repo.save(dto);
  }

  findAll() {
    return this.repo.find({ relations: ['branch'] });
  }

  findOne(id: string) {
    return this.repo.findOne({ where: { id }, relations: ['branch'] });
  }

  update(id: string, dto: Partial<Announcement>) {
    return this.repo.update(id, dto);
  }

  remove(id: string) {
    return this.repo.delete(id);
  }
}
