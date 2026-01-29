import { Branch } from '../../branches/entities/branch.entity';
import { Order } from '../../orders/entities/order.entity';
export declare enum UserRole {
    SUPER_ADMIN = "super_admin",
    ADMIN = "admin",
    CUSTOMER = "customer"
}
export declare class User {
    id: string;
    username: string;
    password?: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    branchId: string;
    address: string;
    contactNumber: string;
    branch: Branch;
    orders: Order[];
    createdAt: Date;
    updatedAt: Date;
}
