import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Branch } from '../../branches/entities/branch.entity';

@Entity()
export class Message {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text')
  content: string;

  @ManyToOne(() => User, { eager: true })
  sender: User;

  @ManyToOne(() => User, { nullable: true })
  receiverUser: User; // For 1-on-1 (e.g. Admin -> Customer)

  @ManyToOne(() => Branch, { nullable: true })
  receiverBranch: Branch; // For Customer -> Branch

  @CreateDateColumn()
  createdAt: Date;
}
