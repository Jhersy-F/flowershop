import { Flower } from '../../flowers/entities/flower.entity';
import { Branch } from '../../branches/entities/branch.entity';
export declare class Inventory {
    id: string;
    quantity: number;
    flower: Flower;
    branch: Branch;
    createdAt: Date;
    updatedAt: Date;
}
