import { Order } from '../../orders/entities/order.entity';
export declare enum DeliveryStatus {
    PREPARING = "preparing",
    ON_WAY = "on_way",
    DELIVERED = "delivered",
    FAILED = "failed"
}
export declare class Delivery {
    id: string;
    order: Order;
    status: DeliveryStatus;
    courierName: string;
    trackingNumber: string;
    createdAt: Date;
    updatedAt: Date;
}
