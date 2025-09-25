import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { CreateRequestDto } from './dto/create-request.dto';
import { UpdateRequestDto } from './dto/update-request.dto';

@Injectable()
export class RequestsService {
  constructor(private prisma: PrismaService) {}

  async create(createRequestDto: CreateRequestDto, userId: string) {
    return this.prisma.request.create({
      data: {
        ...createRequestDto,
        requesterId: userId,
      },
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        asset: {
          select: {
            id: true,
            tagNumber: true,
            name: true,
            type: true,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.request.findMany({
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        asset: {
          select: {
            id: true,
            tagNumber: true,
            name: true,
            type: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.request.findUnique({
      where: { id },
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        asset: {
          select: {
            id: true,
            tagNumber: true,
            name: true,
            type: true,
          },
        },
      },
    });
  }

  async update(id: string, updateRequestDto: UpdateRequestDto) {
    return this.prisma.request.update({
      where: { id },
      data: updateRequestDto,
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        asset: {
          select: {
            id: true,
            tagNumber: true,
            name: true,
            type: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    return this.prisma.request.delete({
      where: { id },
    });
  }

  async findByRequester(userId: string) {
    return this.prisma.request.findMany({
      where: { requesterId: userId },
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        asset: {
          select: {
            id: true,
            tagNumber: true,
            name: true,
            type: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findByStatus(status: string) {
    return this.prisma.request.findMany({
      where: { status },
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        asset: {
          select: {
            id: true,
            tagNumber: true,
            name: true,
            type: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findByType(type: string) {
    return this.prisma.request.findMany({
      where: { type },
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        asset: {
          select: {
            id: true,
            tagNumber: true,
            name: true,
            type: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async approveRequest(id: string, approvedBy: string) {
    return this.prisma.request.update({
      where: { id },
      data: {
        status: 'APPROVED',
        approvedById: approvedBy,
        approvedAt: new Date(),
      },
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        asset: {
          select: {
            id: true,
            tagNumber: true,
            name: true,
            type: true,
          },
        },
      },
    });
  }

  async rejectRequest(id: string, rejectedBy: string, rejectionReason?: string) {
    return this.prisma.request.update({
      where: { id },
      data: {
        status: 'REJECTED',
        approvedById: rejectedBy,
        approvedAt: new Date(),
        rejectionReason,
      },
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        asset: {
          select: {
            id: true,
            tagNumber: true,
            name: true,
            type: true,
          },
        },
      },
    });
  }

  async getRequestStatistics() {
    const total = await this.prisma.request.count();
    const pending = await this.prisma.request.count({ where: { status: 'PENDING' } });
    const approved = await this.prisma.request.count({ where: { status: 'APPROVED' } });
    const rejected = await this.prisma.request.count({ where: { status: 'REJECTED' } });
    const inProgress = await this.prisma.request.count({ where: { status: 'IN_PROGRESS' } });
    const completed = await this.prisma.request.count({ where: { status: 'COMPLETED' } });

    const typeDistribution = await this.prisma.request.groupBy({
      by: ['type'],
      _count: {
        type: true,
      },
    });

    return {
      total,
      byStatus: {
        pending,
        approved,
        rejected,
        inProgress,
        completed,
      },
      byType: typeDistribution,
    };
  }
}
