import { PackagesService } from './packages.service';
import { Package } from './entities/package.entity';
export declare class PackagesController {
    private readonly service;
    constructor(service: PackagesService);
    create(dto: Partial<Package>): Promise<Partial<Package> & Package>;
    findAll(): Promise<Package[]>;
    findOne(id: string): Promise<Package | null>;
    update(id: string, dto: Partial<Package>): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
