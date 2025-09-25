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
import { RequestsService } from './requests.service';
import { CreateRequestDto } from './dto/create-request.dto';
import { UpdateRequestDto } from './dto/update-request.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles, UserRole } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Requests')
@Controller('requests')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class RequestsController {
  constructor(private readonly requestsService: RequestsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new request' })
  @ApiResponse({ status: 201, description: 'Request created successfully' })
  create(@Body() createRequestDto: CreateRequestDto, @CurrentUser() user: any) {
    return this.requestsService.create(createRequestDto, user.userId);
  }

  @Get()
  @Roles(UserRole.MANAGER, UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get all requests (Manager/IT Manager/Admin only)' })
  @ApiResponse({ status: 200, description: 'Requests retrieved successfully' })
  @ApiQuery({ name: 'status', required: false, description: 'Filter by request status' })
  @ApiQuery({ name: 'type', required: false, description: 'Filter by request type' })
  async findAll(
    @Query('status') status?: string,
    @Query('type') type?: string,
  ) {
    if (status) {
      return this.requestsService.findByStatus(status);
    }
    if (type) {
      return this.requestsService.findByType(type);
    }
    return this.requestsService.findAll();
  }

  @Get('statistics')
  @Roles(UserRole.MANAGER, UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get request statistics (Manager/IT Manager/Admin only)' })
  @ApiResponse({ status: 200, description: 'Statistics retrieved successfully' })
  getStatistics() {
    return this.requestsService.getRequestStatistics();
  }

  @Get('my-requests')
  @ApiOperation({ summary: 'Get requests created by current user' })
  @ApiResponse({ status: 200, description: 'User requests retrieved successfully' })
  getMyRequests(@CurrentUser() user: any) {
    return this.requestsService.findByRequester(user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get request by ID' })
  @ApiResponse({ status: 200, description: 'Request retrieved successfully' })
  findOne(@Param('id') id: string) {
    return this.requestsService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Update request (IT Manager/Admin only)' })
  @ApiResponse({ status: 200, description: 'Request updated successfully' })
  update(@Param('id') id: string, @Body() updateRequestDto: UpdateRequestDto) {
    return this.requestsService.update(id, updateRequestDto);
  }

  @Post(':id/approve')
  @Roles(UserRole.MANAGER, UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Approve request (Manager/IT Manager/Admin only)' })
  @ApiResponse({ status: 200, description: 'Request approved successfully' })
  approveRequest(@Param('id') id: string, @CurrentUser() user: any) {
    return this.requestsService.approveRequest(id, user.userId);
  }

  @Post(':id/reject')
  @Roles(UserRole.MANAGER, UserRole.IT_MANAGER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Reject request (Manager/IT Manager/Admin only)' })
  @ApiResponse({ status: 200, description: 'Request rejected successfully' })
  rejectRequest(
    @Param('id') id: string,
    @CurrentUser() user: any,
    @Body() body: { rejectionReason?: string },
  ) {
    return this.requestsService.rejectRequest(id, user.userId, body.rejectionReason);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete request (Admin only)' })
  @ApiResponse({ status: 200, description: 'Request deleted successfully' })
  remove(@Param('id') id: string) {
    return this.requestsService.remove(id);
  }
}
