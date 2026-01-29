import { FlowersService } from './flowers.service';
import { Flower } from './entities/flower.entity';
export declare class FlowersController {
    private readonly service;
    constructor(service: FlowersService);
    create(dto: Partial<Flower>, file: Express.Multer.File): Promise<Partial<Flower> & Flower>;
    findAll(): Promise<Flower[]>;
    findOne(id: string): Promise<Flower | null>;
    update(id: string, dto: Partial<Flower>, file: Express.Multer.File): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
