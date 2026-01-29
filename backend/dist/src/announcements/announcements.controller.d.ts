import { AnnouncementsService } from './announcements.service';
import { Announcement } from './entities/announcement.entity';
export declare class AnnouncementsController {
    private readonly service;
    constructor(service: AnnouncementsService);
    create(dto: Partial<Announcement>): Promise<Partial<Announcement> & Announcement>;
    findAll(): Promise<Announcement[]>;
    findOne(id: string): Promise<Announcement | null>;
    update(id: string, dto: Partial<Announcement>): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
