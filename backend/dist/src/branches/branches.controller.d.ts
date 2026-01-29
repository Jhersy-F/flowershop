import { BranchesService } from './branches.service';
import { Branch } from './entities/branch.entity';
export declare class BranchesController {
    private readonly branchesService;
    constructor(branchesService: BranchesService);
    create(createBranchDto: Partial<Branch>): Promise<Partial<Branch> & Branch>;
    findAll(): Promise<Branch[]>;
    findOne(id: string): Promise<Branch | null>;
    update(id: string, updateBranchDto: Partial<Branch>): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
