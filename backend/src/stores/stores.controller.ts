import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { StoresService } from './stores.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@Controller('stores')
@UseGuards(JwtAuthGuard, RolesGuard)
export class StoresController {
  constructor(private readonly storesService: StoresService) {}

  @Roles(UserRole.ADMIN)
  @Post()
  create(@Body() createStoreDto: CreateStoreDto) {
    return this.storesService.create(createStoreDto);
  }

  @Get() // Authenticated but any role
  findAll() {
    return this.storesService.findAll();
  }

  @Roles(UserRole.OWNER)
  @Get('owner')
  findByOwner(@Request() req: any) {
    return this.storesService.findByOwner(req.user.id);
  }
}
