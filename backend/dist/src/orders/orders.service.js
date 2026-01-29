"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("./entities/order.entity");
const order_item_entity_1 = require("./entities/order-item.entity");
const flowers_service_1 = require("../flowers/flowers.service");
const packages_service_1 = require("../packages/packages.service");
let OrdersService = class OrdersService {
    orderRepo;
    orderItemRepo;
    flowersService;
    packagesService;
    constructor(orderRepo, orderItemRepo, flowersService, packagesService) {
        this.orderRepo = orderRepo;
        this.orderItemRepo = orderItemRepo;
        this.flowersService = flowersService;
        this.packagesService = packagesService;
    }
    async create(user, dto) {
        const order = new order_entity_1.Order();
        order.type = dto.type || order_entity_1.OrderType.CUSTOMER_ORDER;
        order.status = order_entity_1.OrderStatus.PENDING;
        order.items = [];
        let totalAmount = 0;
        if (order.type === order_entity_1.OrderType.CUSTOMER_ORDER) {
            order.customer = user;
            order.targetBranch = dto.targetBranch;
        }
        else if (order.type === order_entity_1.OrderType.BRANCH_RESTOCK) {
            order.requestingBranch = dto.requestingBranch;
        }
        for (const itemDto of dto.items) {
            const orderItem = new order_item_entity_1.OrderItem();
            orderItem.quantity = itemDto.quantity;
            if (itemDto.flowerId) {
                const flower = await this.flowersService.findOne(itemDto.flowerId);
                if (!flower)
                    throw new common_1.BadRequestException('Flower not found');
                orderItem.flower = flower;
                orderItem.price = flower.price;
            }
            else if (itemDto.packageId) {
                const pkg = await this.packagesService.findOne(itemDto.packageId);
                if (!pkg)
                    throw new common_1.BadRequestException('Package not found');
                orderItem.flowerPackage = pkg;
                orderItem.price = pkg.price;
            }
            totalAmount += Number(orderItem.price) * orderItem.quantity;
            order.items.push(orderItem);
        }
        order.totalAmount = totalAmount;
        return this.orderRepo.save(order);
    }
    findAll(user) {
        const relations = ['items', 'items.flower', 'items.flowerPackage', 'customer', 'targetBranch', 'requestingBranch'];
        if (user.role === 'customer') {
            return this.orderRepo.find({ where: { customer: { id: user.userId } }, relations });
        }
        else if (user.role === 'admin') {
            return this.orderRepo.find({
                where: [
                    { targetBranch: { id: user.branchId } },
                    { requestingBranch: { id: user.branchId } }
                ],
                relations
            });
        }
        return this.orderRepo.find({ relations });
    }
    findOne(id) {
        return this.orderRepo.findOne({ where: { id }, relations: ['items', 'items.flower', 'items.flowerPackage', 'customer', 'targetBranch'] });
    }
    async updateStatus(id, status) {
        await this.orderRepo.update(id, { status });
        return this.findOne(id);
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_1.InjectRepository)(order_item_entity_1.OrderItem)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        flowers_service_1.FlowersService,
        packages_service_1.PackagesService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map