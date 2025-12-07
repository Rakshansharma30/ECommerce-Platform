import { IsString, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserRoleDto {
  @ApiProperty({ enum: ['customer', 'admin'] })
  @IsString()
  @IsIn(['customer', 'admin'])
  role: string;
}

