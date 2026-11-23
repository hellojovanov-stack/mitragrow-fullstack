import {
  IsString,
  MinLength,
  IsIn,
  IsNumber,
  Min,
  IsBoolean,
  IsOptional,
} from 'class-validator';

export class CreateSupplierDto {
  @IsString({ message: 'Nama supplier harus berupa teks' })
  @MinLength(3, { message: 'Nama supplier minimal 3 karakter' })
  name: string;

  @IsString()
  @IsIn(['Ayam Fillet', 'Minyak Goreng', 'Beras', 'Tepung', 'Bumbu Dapur'], {
    message:
      'Kategori harus salah satu dari: Ayam Fillet, Minyak Goreng, Beras, Tepung, atau Bumbu Dapur',
  })
  category: string;

  @IsNumber({}, { message: 'Harga barang harus berupa angka' })
  @Min(1000, { message: 'Harga barang minimal Rp1.000' })
  price: number;

  @IsNumber({}, { message: 'Jarak lokasi harus berupa angka (km)' })
  @Min(0, { message: 'Jarak lokasi tidak boleh negatif' })
  distance: number;

  @IsNumber({}, { message: 'Ongkos kirim harus berupa angka' })
  @Min(0, { message: 'Ongkos kirim tidak boleh negatif' })
  deliveryFee: number;

  @IsOptional()
  @IsBoolean({ message: 'Status rekomendasi harus true atau false' })
  isRecommended?: boolean;
}