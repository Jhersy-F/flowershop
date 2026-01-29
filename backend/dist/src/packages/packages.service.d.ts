import { Repository } from 'typeorm';
import { Package } from './entities/package.entity';
export declare class PackagesService {
    private repo;
    constructor(repo: Repository<Package>);
    create(dto: Partial<Package>): Promise<Partial<Package> & Package>;
    findAll(): Promise<Package[]>;
    findOne(id: string): Promise<Package | null>;
    update(id: string, dto: Partial<Package>): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
