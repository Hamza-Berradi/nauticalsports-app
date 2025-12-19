import { IsBoolean, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

class ProviderProfileUpdateDto {
  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  isVerified?: boolean;
}

export class UpdateUserDto {
  @ApiPropertyOptional()
  @ValidateNested()
  @Type(() => ProviderProfileUpdateDto)
  @IsOptional()
  providerProfile?: {
    update: ProviderProfileUpdateDto;
  };
}
