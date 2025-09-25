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
import { DisposalsService } from './disposals.service';
import { CreateDisposalDto } from './dto/create-disposal.dto';
import { UpdateDisposalDto } from './dto/update-disposal.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles, UserRole } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Disposals')
@Controller('disposals')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class DisposalsController {
  constructor(private readonly disposalsService: DisposalsService) {}

  @Post()
  @Roles(UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a new disposal request (IT Manager/Admin only)' })
  @ApiResponse({ status: 201, description: 'Disposal request created successfully' })
  create(@Body() createDisposalDto: CreateDisposalDto, @CurrentUser() user: any) {
    return this.disposalsService.create(createDisposalDto, user.userId);
  }

  @Get()
  @Roles(UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get all disposal requests (IT Manager/Admin only)' })
  @ApiResponse({ status: 200, description: 'Disposal requests retrieved successfully' })
  @ApiQuery({ name: 'status', required: false, description: 'Filter by disposal status' })
  @ApiQuery({ name: 'method', required: false, description: 'Filter by disposal method' })
  async findAll(
    @Query('status') status?: string,
    @Query('method') method?: string,
  ) {
    if (status) {
      return this.disposalsService.findByStatus(status);
    }
    if (method) {
      return this.disposalsService.findByMethod(method);
    }
    return this.disposalsService.findAll();
  }

  @Get('statistics')
  @Roles(UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get disposal statistics (IT Manager/Admin only)' })
  @ApiResponse({ status: 200, description: 'Statistics retrieved successfully' })
  getStatistics() {
    return this.disposalsService.getDisposalStatistics();
  }

  @Get(':id')
  @Roles(UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get disposal request by ID (IT Manager/Admin only)' })
  @ApiResponse({ status: 200, description: 'Disposal request retrieved successfully' })
  findOne(@Param('id') id: string) {
    return this.disposalsService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Update disposal request (IT Manager/Admin only)' })
  @ApiResponse({ status: 200, description: 'Disposal request updated successfully' })
  update(@Param('id') id: string, @Body() updateDisposalDto: UpdateDisposalDto) {
    return this.disposalsService.update(id, updateDisposalDto);
  }

  @Post(':id/approve')
  @Roles(UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Approve disposal request (IT Manager/Admin only)' })
  @ApiResponse({ status: 200, description: 'Disposal request approved successfully' })
  approveDisposal(@Param('id') id: string, @CurrentUser() user: any) {
    return this.disposalsService.approveDisposal(id, user.userId);
  }

  @Post(':id/complete')
  @Roles(UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Complete disposal request (IT Manager/Admin only)' })
  @ApiResponse({ status: 200, description: 'Disposal request completed successfully' })
  completeDisposal(
    @Param('id') id: string,
    @CurrentUser() user: any,
    @Body() body: { actualValue?: number },
  ) {
    return this.disposalsService.completeDisposal(id, user.userId, body.actualValue);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete disposal request (Admin only)' })
  @ApiResponse({ status: 200, description: 'Disposal request deleted successfully' })
  remove(@Param('id') id: string) {
    return this.disposalsService.remove(id);
  }
}
