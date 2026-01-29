import { CategoriesService } from './categories.service';
import { Category } from './entities/category.entity';
export declare class CategoriesController {
    private readonly service;
    constructor(service: CategoriesService);
    create(dto: Partial<Category>): Promise<Partial<Category> & Category>;
    findAll(): Promise<Category[]>;
    findOne(id: string): Promise<Category | null>;
    update(id: string, dto: Partial<Category>): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
