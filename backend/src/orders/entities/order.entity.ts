import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Branch } from '../../branches/entities/branch.entity';
import { OrderItem } from './order-item.entity';

export enum OrderType {
  CUSTOMER_ORDER = 'customer_order',
  BRANCH_RESTOCK = 'branch_restock',
}

export enum OrderStatus {
  PENDING = 'pending',
  PAID = 'paid',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Entity()
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: OrderType, default: OrderType.CUSTOMER_ORDER })
  type: OrderType;

  @Column({ type: 'enum', enum: OrderStatus, default: OrderStatus.PENDING })
  status: OrderStatus;

  @Column('decimal')
  totalAmount: number;

  @ManyToOne(() => User, (user) => user.orders, { nullable: true })
  customer: User; // Null if it's a branch restock order (or maybe Admin user creates it?)

  @ManyToOne(() => Branch, { nullable: true })
  targetBranch: Branch; // The branch fulfilling the order (or Main Branch for restock)

  @ManyToOne(() => Branch, { nullable: true })
  requestingBranch: Branch; // Only for BRANCH_RESTOCK

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
  items: OrderItem[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
