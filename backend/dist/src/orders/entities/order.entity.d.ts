import { User } from '../../users/entities/user.entity';
import { Branch } from '../../branches/entities/branch.entity';
import { OrderItem } from './order-item.entity';
export declare enum OrderType {
    CUSTOMER_ORDER = "customer_order",
    BRANCH_RESTOCK = "branch_restock"
}
export declare enum OrderStatus {
    PENDING = "pending",
    PAID = "paid",
    PROCESSING = "processing",
    SHIPPED = "shipped",
    COMPLETED = "completed",
    CANCELLED = "cancelled"
}
export declare class Order {
    id: string;
    type: OrderType;
    status: OrderStatus;
    totalAmount: number;
    customer: User;
    targetBranch: Branch;
    requestingBranch: Branch;
    items: OrderItem[];
    createdAt: Date;
    updatedAt: Date;
}
