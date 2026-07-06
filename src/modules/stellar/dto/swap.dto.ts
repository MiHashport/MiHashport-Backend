import { IsNumberString, IsString } from 'class-validator';

export class SwapDto {
  @IsString()
  sourceSecret!: string;

  @IsString()
  sendAssetCode!: string;

  @IsNumberString()
  sendAmount!: string;

  @IsString()
  destAssetCode!: string;
}
