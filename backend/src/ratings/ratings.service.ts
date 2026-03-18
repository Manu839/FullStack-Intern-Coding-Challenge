import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from './entities/rating.entity';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';
import { StoresService } from '../stores/stores.service';

@Injectable()
export class RatingsService {
  constructor(
    @InjectRepository(Rating)
    private ratingsRepository: Repository<Rating>,
    private storesService: StoresService,
  ) {}

  async createOrUpdate(userId: string, createRatingDto: CreateRatingDto) {
    let rating = await this.ratingsRepository.findOne({
      where: { user: { id: userId }, store: { id: createRatingDto.storeId } },
    });

    if (rating) {
      rating.rating = createRatingDto.rating;
    } else {
      rating = this.ratingsRepository.create({
        rating: createRatingDto.rating,
        user: { id: userId } as any,
        store: { id: createRatingDto.storeId } as any,
      });
    }

    return this.ratingsRepository.save(rating);
  }

  async update(id: string, userId: string, updateRatingDto: UpdateRatingDto) {
    const rating = await this.ratingsRepository.findOne({ where: { id }, relations: ['user'] });
    if (!rating) throw new NotFoundException('Rating not found');
    if (rating.user.id !== userId) throw new ForbiddenException('Not your rating');

    rating.rating = updateRatingDto.rating;
    return this.ratingsRepository.save(rating);
  }
}
