import { IsEmail, IsEnum, IsNotEmpty, IsString } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsEnum(['INTERN', 'USER', 'ADMIN', 'EDITOR'], {
    message: 'role must be INTERN, USER, ADMIN, or EDITOR',
  })
  role: 'INTERN' | 'USER' | 'ADMIN' | 'EDITOR';
}
