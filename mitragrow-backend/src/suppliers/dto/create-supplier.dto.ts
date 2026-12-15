import {
  IsString,
  IsNotEmpty,
  MinLength,
  IsNumber,
  Min,
  IsBoolean,
  IsOptional,
} from 'class-validator';

export class CreateSupplierDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  nama: string;

  @IsString()
  @IsNotEmpty()
  kategori: string;

  @IsNumber()
  @Min(1000)
  harga: number;

  @IsNumber()
  @Min(0)
  jarak: number;

  @IsNumber()
  @Min(0)
  ongkir: number;

  @IsBoolean()
  @IsOptional()
  isRecommended?: boolean;
}