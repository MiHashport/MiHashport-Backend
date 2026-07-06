import { IsString } from 'class-validator';

export class DeployContractDto {
  @IsString()
  sourceSecret!: string;

  @IsString()
  wasmHash!: string;
}
