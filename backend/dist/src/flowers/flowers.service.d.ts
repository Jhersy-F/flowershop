import { Repository } from 'typeorm';
import { Flower } from './entities/flower.entity';
export declare class FlowersService {
    private repo;
    constructor(repo: Repository<Flower>);
    create(dto: Partial<Flower>): Promise<Partial<Flower> & Flower>;
    findAll(): Promise<Flower[]>;
    findOne(id: string): Promise<Flower | null>;
    update(id: string, dto: Partial<Flower>): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
