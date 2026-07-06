import { IsArray, IsString } from 'class-validator';

export class InvokeContractDto {
  @IsString()
  sourceSecret!: string;

  @IsString()
  contractId!: string;

  @IsString()
  method!: string;

  @IsArray()
  args!: unknown[];
}
