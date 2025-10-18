import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Trip } from '@travelbuddy/shared/types';

@Injectable()
export class TripsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Trip[]> {
    const trips = await this.prisma.trip.findMany({ orderBy: { startDate: 'asc' } });
    return trips.map((t) => this.toShared(t));
  }

  async findById(id: string): Promise<Trip> {
    const trip = await this.prisma.trip.findUnique({ where: { id } });
    if (!trip) throw new NotFoundException('Trip not found');
    return this.toShared(trip);
  }

  private toShared(t: any): Trip {
    return {
      id: t.id,
      ownerId: t.ownerId,
      title: t.title,
      description: t.description,
      startDate: t.startDate.toISOString(),
      endDate: t.endDate.toISOString(),
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString(),
    };
  }
}
