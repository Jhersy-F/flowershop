import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Order } from './order.entity';
import { Flower } from '../../flowers/entities/flower.entity';
import { Package } from '../../packages/entities/package.entity'; // Need to create Package first or assume it exists? 
// Requirement: "manage flower package". I haven't implemented Package entity yet!
// I should create Package entity or reference it later. I'll include it here but comments out if it fails import.
// Actually I see `packages` folder in `list_dir`. Ideally I should create Package entity too.

@Entity()
export class OrderItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Order, (order) => order.items, { onDelete: 'CASCADE' })
  order: Order;

  @ManyToOne(() => Flower, { nullable: true })
  flower: Flower;

  @ManyToOne(() => Package, { nullable: true })
  flowerPackage: Package;

  @Column('int')
  quantity: number;

  @Column('decimal')
  price: number;
}
