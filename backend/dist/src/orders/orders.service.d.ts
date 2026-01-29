import { Repository } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { FlowersService } from '../flowers/flowers.service';
import { PackagesService } from '../packages/packages.service';
export declare class OrdersService {
    private orderRepo;
    private orderItemRepo;
    private flowersService;
    private packagesService;
    constructor(orderRepo: Repository<Order>, orderItemRepo: Repository<OrderItem>, flowersService: FlowersService, packagesService: PackagesService);
    create(user: any, dto: any): Promise<Order>;
    findAll(user: any): Promise<Order[]>;
    findOne(id: string): Promise<Order | null>;
    updateStatus(id: string, status: OrderStatus): Promise<Order | null>;
}
