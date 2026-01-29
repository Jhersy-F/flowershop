import { InventoryService } from './inventory.service';
import { Inventory } from './entities/inventory.entity';
export declare class InventoryController {
    private readonly service;
    constructor(service: InventoryService);
    create(dto: Partial<Inventory>): Promise<Partial<Inventory> & Inventory>;
    findAll(req: any): Promise<Inventory[]>;
    findOne(id: string): Promise<Inventory | null>;
    update(id: string, dto: Partial<Inventory>): Promise<Inventory | null>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
