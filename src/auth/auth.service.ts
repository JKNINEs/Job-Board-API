import { ConflictException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto'
import { RegisterDto } from './dto/register.dto'


@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UsersService,
        private readonly jwtService: JwtService,
    ){}

    async register (registerDto:RegisterDto){
        const {email, password , role} = registerDto

        const existingEmail = await this.userService.findByEmail(email);

        if (existingEmail) {
            throw new ConflictException('You Email or Password is incorrect')
        }

        const passwordHash = await bcrypt.hash(password,10);

        const user = await this.userService.create({
            email,
            passwordHash,
            role,
        });

        const accessToken = await this.signToken(user);

        return {
                user: {
                id: user._id,
                email: user.email,
                role: user.role,
                },
                accessToken,
            };
        } 
    
    private async signToken(user: any) {
    const payload = {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
    };

    return this.jwtService.signAsync(payload);
  }
}


