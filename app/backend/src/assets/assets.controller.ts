import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AssetsService } from './assets.service';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles, UserRole } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Assets')
@Controller('assets')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class AssetsController {
  constructor(private readonly assetsService: AssetsService) {}

  @Post()
  @Roles(UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a new asset (IT Manager/Admin only)' })
  @ApiResponse({ status: 201, description: 'Asset created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Insufficient permissions' })
  create(@Body() createAssetDto: CreateAssetDto) {
    return this.assetsService.create(createAssetDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all assets' })
  @ApiResponse({ status: 200, description: 'Assets retrieved successfully' })
  @ApiQuery({ name: 'status', required: false, description: 'Filter by asset status' })
  @ApiQuery({ name: 'type', required: false, description: 'Filter by asset type' })
  @ApiQuery({ name: 'userId', required: false, description: 'Filter by assigned user ID' })
  async findAll(
    @Query('status') status?: string,
    @Query('type') type?: string,
    @Query('userId') userId?: string,
  ) {
    if (status) {
      return this.assetsService.findByStatus(status);
    }
    if (type) {
      return this.assetsService.findByType(type);
    }
    if (userId) {
      return this.assetsService.findByAssignedUser(userId);
    }
    return this.assetsService.findAll();
  }

  @Get('statistics')
  @Roles(UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get asset statistics (IT Manager/Admin only)' })
  @ApiResponse({ status: 200, description: 'Statistics retrieved successfully' })
  getStatistics() {
    return this.assetsService.getAssetStatistics();
  }

  @Get('my-assets')
  @ApiOperation({ summary: 'Get assets assigned to current user' })
  @ApiResponse({ status: 200, description: 'User assets retrieved successfully' })
  getMyAssets(@CurrentUser() user: any) {
    return this.assetsService.findByAssignedUser(user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get asset by ID' })
  @ApiResponse({ status: 200, description: 'Asset retrieved successfully' })
  findOne(@Param('id') id: string) {
    return this.assetsService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Update asset (IT Manager/Admin only)' })
  @ApiResponse({ status: 200, description: 'Asset updated successfully' })
  update(@Param('id') id: string, @Body() updateAssetDto: UpdateAssetDto) {
    return this.assetsService.update(id, updateAssetDto);
  }

  @Delete(':id')
  @Roles(UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete asset (IT Manager/Admin only)' })
  @ApiResponse({ status: 200, description: 'Asset deleted successfully' })
  remove(@Param('id') id: string) {
    return this.assetsService.remove(id);
  }
}
