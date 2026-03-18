import { Controller, Post, Body, Patch, Param, UseGuards, Request } from '@nestjs/common';
import { RatingsService } from './ratings.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@Controller('ratings')
@UseGuards(JwtAuthGuard, RolesGuard)
export class RatingsController {
  constructor(private readonly ratingsService: RatingsService) {}

  @Roles(UserRole.USER)
  @Post()
  create(@Request() req: any, @Body() createRatingDto: CreateRatingDto) {
    return this.ratingsService.createOrUpdate(req.user.id, createRatingDto);
  }

  @Roles(UserRole.USER)
  @Patch(':id')
  update(@Param('id') id: string, @Request() req: any, @Body() updateRatingDto: UpdateRatingDto) {
    return this.ratingsService.update(id, req.user.id, updateRatingDto);
  }
}
