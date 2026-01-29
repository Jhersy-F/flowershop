import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderType, OrderStatus } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { FlowersService } from '../flowers/flowers.service';
import { PackagesService } from '../packages/packages.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private orderRepo: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemRepo: Repository<OrderItem>,
    private flowersService: FlowersService,
    private packagesService: PackagesService,
  ) {}

  async create(user: any, dto: any) {
    // dto { type, items: [{ flowerId, packageId, quantity }] }
    const order = new Order();
    order.type = dto.type || OrderType.CUSTOMER_ORDER;
    order.status = OrderStatus.PENDING;
    order.items = [];
    let totalAmount = 0;

    if (order.type === OrderType.CUSTOMER_ORDER) {
        order.customer = user; // Assuming user is the customer entity or ref
        order.targetBranch = dto.targetBranch; // Customer selects branch
    } else if (order.type === OrderType.BRANCH_RESTOCK) {
        order.requestingBranch = dto.requestingBranch; // or infer from user.branchId
        // targetBranch is Main Branch (nullable implies Main or specific ID)
    }

    // Process items
    for (const itemDto of dto.items) {
        const orderItem = new OrderItem();
        orderItem.quantity = itemDto.quantity;
        
        if (itemDto.flowerId) {
            const flower = await this.flowersService.findOne(itemDto.flowerId);
            if (!flower) throw new BadRequestException('Flower not found');
            orderItem.flower = flower;
            orderItem.price = flower.price;
        } else if (itemDto.packageId) {
             const pkg = await this.packagesService.findOne(itemDto.packageId);
             if (!pkg) throw new BadRequestException('Package not found');
             orderItem.flowerPackage = pkg;
             orderItem.price = pkg.price;
        }
        
        totalAmount += Number(orderItem.price) * orderItem.quantity;
        order.items.push(orderItem);
    }
    
    order.totalAmount = totalAmount;

    return this.orderRepo.save(order);
  }

  findAll(user: any) {
    const relations = ['items', 'items.flower', 'items.flowerPackage', 'customer', 'targetBranch', 'requestingBranch'];
    if (user.role === 'customer') {
        return this.orderRepo.find({ where: { customer: { id: user.userId } }, relations });
    } else if (user.role === 'admin') {
        // Admin sees orders where targetBranch is their branch (incoming customer orders)
        // OR where requestingBranch is their branch (outgoing restock orders)
        return this.orderRepo.find({ 
            where: [
                { targetBranch: { id: user.branchId } },
                { requestingBranch: { id: user.branchId } }
            ],
            relations 
        });
    }
    // Super Admin sees all
    return this.orderRepo.find({ relations });
  }

  findOne(id: string) {
    return this.orderRepo.findOne({ where: { id }, relations: ['items', 'items.flower', 'items.flowerPackage', 'customer', 'targetBranch'] });
  }

  async updateStatus(id: string, status: OrderStatus) {
    await this.orderRepo.update(id, { status });
    return this.findOne(id);
  }
}
