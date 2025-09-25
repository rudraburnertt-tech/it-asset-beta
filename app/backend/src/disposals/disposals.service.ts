import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { CreateDisposalDto } from './dto/create-disposal.dto';
import { UpdateDisposalDto } from './dto/update-disposal.dto';

@Injectable()
export class DisposalsService {
  constructor(private prisma: PrismaService) {}

  async create(createDisposalDto: CreateDisposalDto, userId: string) {
    return this.prisma.disposal.create({
      data: {
        ...createDisposalDto,
        requestedById: userId,
      },
      include: {
        asset: {
          include: {
            assignedUser: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        requestedBy: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.disposal.findMany({
      include: {
        asset: {
          include: {
            assignedUser: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        requestedBy: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.disposal.findUnique({
      where: { id },
      include: {
        asset: {
          include: {
            assignedUser: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        requestedBy: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }

  async update(id: string, updateDisposalDto: UpdateDisposalDto) {
    return this.prisma.disposal.update({
      where: { id },
      data: updateDisposalDto,
      include: {
        asset: {
          include: {
            assignedUser: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        requestedBy: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    return this.prisma.disposal.delete({
      where: { id },
    });
  }

  async findByStatus(status: string) {
    return this.prisma.disposal.findMany({
      where: { status },
      include: {
        asset: {
          include: {
            assignedUser: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        requestedBy: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findByMethod(method: string) {
    return this.prisma.disposal.findMany({
      where: { method },
      include: {
        asset: {
          include: {
            assignedUser: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        requestedBy: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async approveDisposal(id: string, approvedBy: string) {
    return this.prisma.disposal.update({
      where: { id },
      data: {
        status: 'APPROVED',
        approvedById: approvedBy,
        approvedAt: new Date(),
      },
      include: {
        asset: {
          include: {
            assignedUser: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        requestedBy: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }

  async completeDisposal(id: string, completedBy: string, actualValue?: number) {
    return this.prisma.disposal.update({
      where: { id },
      data: {
        status: 'COMPLETED',
        completedById: completedBy,
        completedAt: new Date(),
        actualValue,
      },
      include: {
        asset: {
          include: {
            assignedUser: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        requestedBy: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }

  async getDisposalStatistics() {
    const total = await this.prisma.disposal.count();
    const pending = await this.prisma.disposal.count({ where: { status: 'PENDING' } });
    const approved = await this.prisma.disposal.count({ where: { status: 'APPROVED' } });
    const inProgress = await this.prisma.disposal.count({ where: { status: 'IN_PROGRESS' } });
    const completed = await this.prisma.disposal.count({ where: { status: 'COMPLETED' } });

    const methodDistribution = await this.prisma.disposal.groupBy({
      by: ['method'],
      _count: {
        method: true,
      },
    });

    const totalValue = await this.prisma.disposal.aggregate({
      _sum: {
        actualValue: true,
      },
    });

    return {
      total,
      byStatus: {
        pending,
        approved,
        inProgress,
        completed,
      },
      byMethod: methodDistribution,
      totalValue: totalValue._sum.actualValue || 0,
    };
  }
}
