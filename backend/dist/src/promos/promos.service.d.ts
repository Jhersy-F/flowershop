import { Repository } from 'typeorm';
import { Promo } from './entities/promo.entity';
export declare class PromosService {
    private repo;
    constructor(repo: Repository<Promo>);
    create(dto: Partial<Promo>): Promise<Partial<Promo> & Promo>;
    findAll(): Promise<Promo[]>;
    findOne(id: string): Promise<Promo | null>;
    update(id: string, dto: Partial<Promo>): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
