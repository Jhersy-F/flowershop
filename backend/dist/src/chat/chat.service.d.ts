import { Repository } from 'typeorm';
import { Message } from './entities/message.entity';
import { User } from '../users/entities/user.entity';
export declare class ChatService {
    private repo;
    constructor(repo: Repository<Message>);
    saveMessage(sender: User, content: string, receiverUserId?: string, receiverBranchId?: string): Promise<Message>;
    getMessagesForUser(userId: string): Promise<Message[]>;
    getMessagesForBranch(branchId: string): Promise<Message[]>;
}
