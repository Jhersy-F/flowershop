import { Repository } from 'typeorm';
import { Delivery } from './entities/delivery.entity';
export declare class DeliveriesService {
    private repo;
    constructor(repo: Repository<Delivery>);
    create(dto: Partial<Delivery>): Promise<Partial<Delivery> & Delivery>;
    findAll(): Promise<Delivery[]>;
    findOne(id: string): Promise<Delivery | null>;
    update(id: string, dto: Partial<Delivery>): Promise<import("typeorm").UpdateResult>;
}
