import { Category } from '../../categories/entities/category.entity';
import { Inventory } from '../../inventory/entities/inventory.entity';
export declare class Flower {
    id: string;
    name: string;
    price: number;
    description: string;
    imageUrl: string;
    category: Category;
    inventory: Inventory[];
    createdAt: Date;
    updatedAt: Date;
}
