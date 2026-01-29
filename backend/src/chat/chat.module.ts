import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChatService } from './chat.service';
import { ChatGateway } from './chat.gateway';
import { Message } from './entities/message.entity';
import { UsersModule } from '../users/users.module';
import { BranchesModule } from '../branches/branches.module';
import { AuthModule } from '../auth/auth.module'; // For verifying token if needed in Gateway

@Module({
  imports: [
    TypeOrmModule.forFeature([Message]),
    UsersModule, 
    BranchesModule,
    AuthModule
  ],
  providers: [ChatGateway, ChatService],
  exports: [ChatService]
})
export class ChatModule {}
