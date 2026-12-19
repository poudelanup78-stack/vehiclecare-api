import { IsEmail, IsNotEmpty, Matches, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty()
  fullName!: string;

  @IsEmail()
  email!: string;

  @Matches(/^9\d{9}$/, { message: 'phone must be 10 digits starting with 9' })
  phone!: string;

  @MinLength(8, { message: 'password must be at least 8 characters' })
  password!: string;
}
