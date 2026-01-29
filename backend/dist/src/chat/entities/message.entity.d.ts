import { User } from '../../users/entities/user.entity';
import { Branch } from '../../branches/entities/branch.entity';
export declare class Message {
    id: string;
    content: string;
    sender: User;
    receiverUser: User;
    receiverBranch: Branch;
    createdAt: Date;
}
