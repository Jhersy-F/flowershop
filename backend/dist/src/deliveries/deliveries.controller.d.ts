import { DeliveriesService } from './deliveries.service';
import { Delivery } from './entities/delivery.entity';
export declare class DeliveriesController {
    private readonly service;
    constructor(service: DeliveriesService);
    create(dto: Partial<Delivery>): Promise<Partial<Delivery> & Delivery>;
    findAll(): Promise<Delivery[]>;
    findOne(id: string): Promise<Delivery | null>;
    update(id: string, dto: Partial<Delivery>): Promise<import("typeorm").UpdateResult>;
}
