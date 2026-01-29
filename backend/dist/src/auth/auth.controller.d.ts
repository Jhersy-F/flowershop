import { AuthService } from './auth.service';
import { User } from '../users/entities/user.entity';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(req: any): Promise<{
        access_token: string;
        user: {
            id: any;
            username: any;
            role: any;
            firstName: any;
            lastName: any;
        };
    }>;
    register(createUserDto: Partial<User>): Promise<User>;
}
