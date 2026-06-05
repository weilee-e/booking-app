import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Booking, RoomName } from 'generated/prisma/client';
import { PrismaService } from 'src/prisma';
import { roomsConfig } from 'src/Room/dto';

@Injectable()
export class BookingService {
  constructor(private readonly prisma: PrismaService) {}

  async bookRoom(
    name: RoomName,
    people: number,
    startTime: Date,
    endTime: Date,
  ): Promise<Booking> {
    const nameRoom = roomsConfig[name];
    if (!nameRoom) {
      throw new NotFoundException('Room not found');
    }

    if (people > nameRoom.maxPeople) {
      throw new BadRequestException('Limit of people exceeded');
    }

    const isBooked = await this.prisma.booking.findFirst({
      where: {
        roomName: name,
        AND: [{ startTime: { lte: endTime } }, { endTime: { gte: startTime } }],
      },
    });

    if (isBooked) {
      throw new BadRequestException('This room booked now');
    }
    return this.prisma.booking.create({
      data: {
        roomName: name,
        startTime: startTime,
        endTime: endTime,
      },
    });
  }
}
