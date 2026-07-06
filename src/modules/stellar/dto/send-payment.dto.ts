import { IsNumberString, IsString } from 'class-validator';

export class SendPaymentDto {
  @IsString()
  sourceSecret!: string;

  @IsString()
  destinationPublicKey!: string;

  @IsString()
  assetCode!: string;

  @IsNumberString()
  amount!: string;
}
