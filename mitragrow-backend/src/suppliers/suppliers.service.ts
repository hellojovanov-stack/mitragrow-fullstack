import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { UpdateSupplierDto } from './dto/update-supplier.dto';
import { Supplier } from './entities/supplier.entity';

@Injectable()
export class SuppliersService {
  private suppliers: Supplier[] = [
    {
      id: 1,
      name: 'Ayam Jaya',
      category: 'Ayam Fillet',
      price: 30000,
      distance: 4,
      deliveryFee: 10000,
      isRecommended: true,
    },
    {
      id: 2,
      name: 'Pangan Makmur',
      category: 'Ayam Fillet',
      price: 32000,
      distance: 2,
      deliveryFee: 5000,
      isRecommended: true,
    },
  ];

  private nextId = 3;

  create(createSupplierDto: CreateSupplierDto): Supplier {
    const isDuplicate = this.suppliers.some(
      (s) => s.name.toLowerCase() === createSupplierDto.name.toLowerCase(),
    );
    if (isDuplicate) {
      throw new ConflictException(
        `Supplier dengan nama "${createSupplierDto.name}" sudah terdaftar di MitraGrow.`,
      );
    }

    const newSupplier: Supplier = {
      id: this.nextId++,
      ...createSupplierDto,
      isRecommended: createSupplierDto.isRecommended ?? false,
    };

    this.suppliers.push(newSupplier);
    return newSupplier;
  }

  findAll(): Supplier[] {
    return this.suppliers;
  }

  findOne(id: number): Supplier {
    const supplier = this.suppliers.find((s) => s.id === id);
    if (!supplier) {
      throw new NotFoundException(`Supplier dengan ID #${id} tidak ditemukan.`);
    }
    return supplier;
  }

  update(id: number, updateSupplierDto: UpdateSupplierDto): Supplier {
    const supplier = this.findOne(id);

    if (updateSupplierDto.name) {
      const isDuplicate = this.suppliers.some(
        (s) =>
          s.id !== id &&
          s.name.toLowerCase() === updateSupplierDto.name!.toLowerCase(),
      );
      if (isDuplicate) {
        throw new ConflictException(
          `Nama supplier "${updateSupplierDto.name}" sudah digunakan supplier lain.`,
        );
      }
    }

    Object.assign(supplier, updateSupplierDto);
    return supplier;
  }

  remove(id: number): { message: string } {
    const index = this.suppliers.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new NotFoundException(`Supplier dengan ID #${id} tidak ditemukan.`);
    }

    const deleted = this.suppliers.splice(index, 1)[0];
    return { message: `Supplier "${deleted.name}" berhasil dihapus.` };
  }
}