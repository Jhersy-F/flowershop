import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

import { FlowersService } from './flowers.service';
import { Flower } from './entities/flower.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@Controller('flowers')
export class FlowersController {
  constructor(private readonly service: FlowersService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN)
  @UseInterceptors(FileInterceptor('image', {
    storage: diskStorage({
      destination: './uploads/flowers',
      filename: (req, file, cb) => {
        const randomName = Array(32).fill(null).map(() => (Math.round(Math.random() * 16)).toString(16)).join('');
        return cb(null, `${randomName}${extname(file.originalname)}`);
      }
    })
  }))
  create(@Body() dto: Partial<Flower>, @UploadedFile() file: Express.Multer.File) {
    if (file) {
      dto.imageUrl = `http://localhost:3000/uploads/flowers/${file.filename}`;
    }
    // Parse numeric string to number if needed, though simple DTO mapping usually handles JSON. 
    // With FormData, numbers come as strings.
    if (dto.price) {
      dto.price = parseFloat(dto.price.toString());
    }
    // Handle category ID string from FormData
    if (dto['category'] && typeof dto['category'] === 'string') {
        dto['category'] = { id: dto['category'] } as any;
    }
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN)
  @UseInterceptors(FileInterceptor('image', {
    storage: diskStorage({
      destination: './uploads/flowers',
      filename: (req, file, cb) => {
        const randomName = Array(32).fill(null).map(() => (Math.round(Math.random() * 16)).toString(16)).join('');
        return cb(null, `${randomName}${extname(file.originalname)}`);
      }
    })
  }))
  update(@Param('id') id: string, @Body() dto: Partial<Flower>, @UploadedFile() file: Express.Multer.File) {
    if (file) {
      dto.imageUrl = `http://localhost:3000/uploads/flowers/${file.filename}`;
    }
    if (dto.price) {
        dto.price = parseFloat(dto.price.toString());
    }
    if (dto['category'] && typeof dto['category'] === 'string') {
        dto['category'] = { id: dto['category'] } as any;
    }
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN)
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
