import { WebSocketGateway, WebSocketServer, SubscribeMessage, OnGatewayConnection, OnGatewayDisconnect, ConnectedSocket, MessageBody } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';
import { AuthService } from '../auth/auth.service';
import { JwtService } from '@nestjs/jwt';

@WebSocketGateway({ cors: { origin: '*' } })
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;

  constructor(
    private chatService: ChatService,
    private jwtService: JwtService
  ) {}

  async handleConnection(client: Socket) {
    // Basic auth check via query token
    const token = client.handshake.query.token as string;
    if (token) {
        try {
            const payload = this.jwtService.verify(token, { secret: 'supersecretkey' }); // Should use ConfigService
            client.data.user = payload;
            if (payload.role === 'customer') {
                client.join(`user_${payload.sub}`);
            } else if (payload.role === 'admin') {
                client.join(`branch_${payload.branchId}`);
                client.join(`user_${payload.sub}`);
            } else if (payload.role === 'super_admin') {
                client.join('super_admin');
            }
        } catch (e) {
            client.disconnect();
        }
    }
  }

  handleDisconnect(client: Socket) {}

  @SubscribeMessage('sendMessage')
  async handleMessage(@ConnectedSocket() client: Socket, @MessageBody() payload: any) {
      if (!client.data.user) return;
      const { content, receiverUserId, receiverBranchId } = payload;
      
      // Save message
      // Need full sender object, constructing minimal one from payload
      const sender = { id: client.data.user.sub } as any; 
      const msg = await this.chatService.saveMessage(sender, content, receiverUserId, receiverBranchId);

      // Emit to receivers
      if (receiverUserId) {
          this.server.to(`user_${receiverUserId}`).emit('newMessage', msg);
      }
      if (receiverBranchId) {
          this.server.to(`branch_${receiverBranchId}`).emit('newMessage', msg);
      }
      return msg; // ack
  }
}
