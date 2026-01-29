"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const chat_service_1 = require("./chat.service");
const jwt_1 = require("@nestjs/jwt");
let ChatGateway = class ChatGateway {
    chatService;
    jwtService;
    server;
    constructor(chatService, jwtService) {
        this.chatService = chatService;
        this.jwtService = jwtService;
    }
    async handleConnection(client) {
        const token = client.handshake.query.token;
        if (token) {
            try {
                const payload = this.jwtService.verify(token, { secret: 'supersecretkey' });
                client.data.user = payload;
                if (payload.role === 'customer') {
                    client.join(`user_${payload.sub}`);
                }
                else if (payload.role === 'admin') {
                    client.join(`branch_${payload.branchId}`);
                    client.join(`user_${payload.sub}`);
                }
                else if (payload.role === 'super_admin') {
                    client.join('super_admin');
                }
            }
            catch (e) {
                client.disconnect();
            }
        }
    }
    handleDisconnect(client) { }
    async handleMessage(client, payload) {
        if (!client.data.user)
            return;
        const { content, receiverUserId, receiverBranchId } = payload;
        const sender = { id: client.data.user.sub };
        const msg = await this.chatService.saveMessage(sender, content, receiverUserId, receiverBranchId);
        if (receiverUserId) {
            this.server.to(`user_${receiverUserId}`).emit('newMessage', msg);
        }
        if (receiverBranchId) {
            this.server.to(`branch_${receiverBranchId}`).emit('newMessage', msg);
        }
        return msg;
    }
};
exports.ChatGateway = ChatGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], ChatGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('sendMessage'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "handleMessage", null);
exports.ChatGateway = ChatGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({ cors: { origin: '*' } }),
    __metadata("design:paramtypes", [chat_service_1.ChatService,
        jwt_1.JwtService])
], ChatGateway);
//# sourceMappingURL=chat.gateway.js.map