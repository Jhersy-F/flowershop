import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Flower } from '../../flowers/entities/flower.entity';
import { Branch } from '../../branches/entities/branch.entity';

@Entity()
export class Inventory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('int', { default: 0 })
  quantity: number;

  @ManyToOne(() => Flower, (flower) => flower.inventory)
  flower: Flower;

  @ManyToOne(() => Branch, { nullable: true }) // Nullable for Main Branch (Global Inventory) or specific Main Branch ID? 
  // Requirement: "Super admin can manage inventory". "Admin can manage inventory".
  // "Branch orders(all branches can order from main branches)".
  // So there is a generic "Main" inventory.
  // We can treat Main as just another Branch with a special flag or just ID.
  branch: Branch;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
