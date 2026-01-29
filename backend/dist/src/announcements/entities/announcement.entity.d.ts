import { Branch } from '../../branches/entities/branch.entity';
export declare class Announcement {
    id: string;
    title: string;
    content: string;
    branch: Branch;
    createdAt: Date;
    updatedAt: Date;
}
