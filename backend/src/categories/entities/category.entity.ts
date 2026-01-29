import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Flower } from '../../flowers/entities/flower.entity';

@Entity()
export class Category {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @OneToMany(() => Flower, (flower) => flower.category)
  flowers: Flower[];
}
