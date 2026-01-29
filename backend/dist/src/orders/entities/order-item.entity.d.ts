import { Order } from './order.entity';
import { Flower } from '../../flowers/entities/flower.entity';
import { Package } from '../../packages/entities/package.entity';
export declare class OrderItem {
    id: string;
    order: Order;
    flower: Flower;
    flowerPackage: Package;
    quantity: number;
    price: number;
}
