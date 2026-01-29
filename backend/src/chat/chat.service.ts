import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './entities/message.entity';
import { User } from '../users/entities/user.entity';
import { Branch } from '../branches/entities/branch.entity';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(Message)
    private repo: Repository<Message>,
  ) {}

  async saveMessage(sender: User, content: string, receiverUserId?: string, receiverBranchId?: string) {
    const msg = new Message();
    msg.content = content;
    msg.sender = sender;
    if (receiverUserId) {
        msg.receiverUser = { id: receiverUserId } as User;
    }
    if (receiverBranchId) {
        msg.receiverBranch = { id: receiverBranchId } as Branch;
    }
    return this.repo.save(msg);
  }

  async getMessagesForUser(userId: string) {
      return this.repo.find({
          where: [
              { sender: { id: userId } },
              { receiverUser: { id: userId } }
          ],
          order: { createdAt: 'ASC' },
          relations: ['sender', 'receiverUser', 'receiverBranch']
      });
  }

  async getMessagesForBranch(branchId: string) {
    return this.repo.find({
        where: [
            { receiverBranch: { id: branchId } },
            // Sent by admins of this branch?
             // If Admins reply, they are senders. But they rely to a user?
             // Logic: Find messages where receiverBranch is this branch.
             // AND messages sent by Admins of this branch? (complex)
             // Simplified: Just incoming to branch. Replies usually go to User.
        ],
        order: { createdAt: 'ASC' },
        relations: ['sender', 'receiverBranch']
    });
  }
}
