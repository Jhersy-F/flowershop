import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Order } from '../../orders/entities/order.entity';

export enum DeliveryStatus {
  PREPARING = 'preparing',
  ON_WAY = 'on_way',
  DELIVERED = 'delivered',
  FAILED = 'failed',
}

@Entity()
export class Delivery {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => Order)
  @JoinColumn()
  order: Order;

  @Column({ type: 'enum', enum: DeliveryStatus, default: DeliveryStatus.PREPARING })
  status: DeliveryStatus;

  @Column({ nullable: true })
  courierName: string;

  @Column({ nullable: true })
  trackingNumber: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
