import { Branch } from '../../branches/entities/branch.entity';
export declare class Promo {
    id: string;
    name: string;
    description: string;
    discountPercentage: number;
    startDate: Date;
    endDate: Date;
    branch: Branch;
    createdAt: Date;
    updatedAt: Date;
}
