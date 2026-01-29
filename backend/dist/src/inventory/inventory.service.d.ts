import { Repository } from 'typeorm';
import { Inventory } from './entities/inventory.entity';
export declare class InventoryService {
    private repo;
    constructor(repo: Repository<Inventory>);
    create(dto: Partial<Inventory>): Promise<Partial<Inventory> & Inventory>;
    findAll(): Promise<Inventory[]>;
    findOne(id: string): Promise<Inventory | null>;
    findByBranch(branchId: string): Promise<Inventory[]>;
    update(id: string, dto: Partial<Inventory>): Promise<Inventory | null>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
