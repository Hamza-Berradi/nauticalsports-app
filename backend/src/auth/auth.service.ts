import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findOne(email);
    if (user) {
      const isMatch = await bcrypt.compare(pass, user.passwordHash);
      if (isMatch) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { passwordHash, ...result } = user;
        return result;
      }
    }
    return null;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async login(user: any) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    const payload = { sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        id: user.id,
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        email: user.email,
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        role: user.role,
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        fullName: user.fullName,
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        provider: user.provider,
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        partner: user.partner,
      },
    };
  }

  async register(data: any) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const createData: any = {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      email: data.email,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      fullName: data.name, // Mapping 'name' from DTO to 'fullName'
      passwordHash: hashedPassword,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      role: data.role,
    };

    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (data.role === 'provider' && data.companyName) {
      createData.provider = {
        create: {
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          businessName: data.companyName, // Mapping 'companyName' from DTO to 'businessName'
        },
      };
    } else if (data.role === 'partner' && data.companyName) {
      createData.partner = {
        create: {
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          companyName: data.companyName,
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          type: data.partnerType || 'affiliate',
        },
      };
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const user = await this.usersService.create(createData);
    return this.login(user);
  }
}
