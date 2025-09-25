import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';

@Injectable()
export class AssetsService {
  constructor(private prisma: PrismaService) {}

  async create(createAssetDto: CreateAssetDto) {
    return this.prisma.asset.create({
      data: createAssetDto,
      include: {
        assignedUser: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.asset.findMany({
      include: {
        assignedUser: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.asset.findUnique({
      where: { id },
      include: {
        assignedUser: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async findByTag(tagNumber: string) {
    return this.prisma.asset.findUnique({
      where: { tagNumber },
      include: {
        assignedUser: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async update(id: string, updateAssetDto: UpdateAssetDto) {
    return this.prisma.asset.update({
      where: { id },
      data: updateAssetDto,
      include: {
        assignedUser: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    return this.prisma.asset.delete({
      where: { id },
    });
  }

  async findByStatus(status: string) {
    return this.prisma.asset.findMany({
      where: { status },
      include: {
        assignedUser: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findByType(type: string) {
    return this.prisma.asset.findMany({
      where: { type },
      include: {
        assignedUser: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findByAssignedUser(userId: string) {
    return this.prisma.asset.findMany({
      where: { assignedUserId: userId },
      include: {
        assignedUser: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async getAssetStatistics() {
    const total = await this.prisma.asset.count();
    const active = await this.prisma.asset.count({ where: { status: 'ACTIVE' } });
    const inactive = await this.prisma.asset.count({ where: { status: 'INACTIVE' } });
    const maintenance = await this.prisma.asset.count({ where: { status: 'MAINTENANCE' } });
    const retired = await this.prisma.asset.count({ where: { status: 'RETIRED' } });

    const typeDistribution = await this.prisma.asset.groupBy({
      by: ['type'],
      _count: {
        type: true,
      },
    });

    return {
      total,
      byStatus: {
        active,
        inactive,
        maintenance,
        retired,
      },
      byType: typeDistribution,
    };
  }
}
