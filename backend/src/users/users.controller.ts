import {
  Controller,
  Get,
  UseGuards,
  Patch,
  Param,
  Body,
  Delete,
  Put,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';
import { UpdateUserDto } from './dto/update-user.dto';
import { IsEnum, IsString, IsOptional, IsBooleanString } from 'class-validator';
import { ApiBearerAuth, ApiTags, ApiQuery } from '@nestjs/swagger';

// Inline Query DTO for brevity or strictly typed param
export class UserQueryDto {
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @IsOptional()
  @IsBooleanString()
  approved?: string;
}

@ApiTags('users')
@ApiBearerAuth()
@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Get()
  @Roles(UserRole.admin)
  @ApiQuery({ name: 'role', enum: UserRole, required: false })
  @ApiQuery({
    name: 'approved',
    required: false,
    description: 'Filter by approval status (true/false)',
  })
  async findAll(@Query() query: UserQueryDto) {
    const where: any = {};
    if (query.role) {
      where.role = query.role;
    }
    if (query.approved === 'false') {
      where.providerProfile = {
        isVerified: false,
      };
    }
    return this.usersService.findAll({ where });
  }

  @Put(':id')
  @Roles(UserRole.admin)
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    // Transform DTO structure to match Service if needed, or update service to accept DTO
    // Service likely accepts Prisma input.
    // The previous code passed `userData` directly.
    return this.usersService.update(id, updateUserDto);
  }

  @Patch(':id/role')
  @UseGuards(RolesGuard)
  @Roles(UserRole.admin)
  async updateRole(@Param('id') id: string, @Body('role') role: UserRole) {
    return this.usersService.updateRole(id, role);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.admin)
  async remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
