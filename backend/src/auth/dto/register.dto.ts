import { IsEmail, IsNotEmpty, MinLength, IsOptional } from 'class-validator';

// DTO for user registration - validates the incoming request body
export class RegisterDto {
  @IsEmail({}, { message: 'Please provide a valid email' })
  email: string;

  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password: string;

  @IsOptional()
  name?: string;
}
