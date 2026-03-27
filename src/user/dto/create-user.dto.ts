import { IsString, IsNotEmpty, IsOptional, MinLength, IsEnum, MaxLength } from 'class-validator';
import { UserStatus } from '../enums/user-status.enum';

export class CreateUserDto {
  @IsString({ message: 'Username must be a string' })
  @IsNotEmpty({ message: 'Username cannot be empty' })
  @MaxLength(20, { message: 'Username length cannot exceed 20' })
  username: string;

  @IsString()
  @IsNotEmpty({ message: 'Password cannot be empty' })
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password: string;

  @IsString()
  @IsOptional()
  nickname?: string;

  @IsString()
  @IsOptional()
  avatar?: string;

  @IsEnum(UserStatus, { message: 'Invalid status value' })
  @IsOptional()
  status?: UserStatus;
}
