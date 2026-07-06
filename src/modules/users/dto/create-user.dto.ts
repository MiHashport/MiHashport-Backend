import { IsPhoneNumber } from 'class-validator';

export class CreateUserDto {
  @IsPhoneNumber()
  whatsappPhoneNumber!: string;
}
