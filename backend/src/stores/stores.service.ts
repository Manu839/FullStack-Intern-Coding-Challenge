import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Store } from './entities/store.entity';
import { CreateStoreDto } from './dto/create-store.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class StoresService {
  constructor(
    @InjectRepository(Store)
    private storesRepository: Repository<Store>,
    private usersService: UsersService,
  ) {}

  async create(createStoreDto: CreateStoreDto) {
    const store = this.storesRepository.create({
      name: createStoreDto.name,
      email: createStoreDto.email,
      address: createStoreDto.address,
    });

    if (createStoreDto.ownerId) {
      const owner = await this.usersService.findById(createStoreDto.ownerId);
      if (owner) store.owner = owner;
    }

    return this.storesRepository.save(store);
  }

  async findAll() {
    // Return all stores
    return this.storesRepository.find({ relations: ['ratings'] });
  }

  async findByOwner(ownerId: string) {
    return this.storesRepository.find({
      where: { owner: { id: ownerId } },
      relations: ['ratings', 'ratings.user'],
    });
  }
}
