import { User } from '../../users/entities/user.entity';
export declare class Branch {
    id: string;
    name: string;
    address: string;
    contactNumber: string;
    users: User[];
    createdAt: Date;
    updatedAt: Date;
}
