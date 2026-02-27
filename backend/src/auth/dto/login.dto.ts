import { IsEmail, IsNotEmpty } from 'class-validator';

// DTO for user login
export class LoginDto {
  @IsEmail({}, { message: 'Please provide a valid email' })
  email: string;

  @IsNotEmpty({ message: 'Password is required' })
  password: string;
}
