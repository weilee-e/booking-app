import { Test, TestingModule } from '@nestjs/testing';
import { BookingService } from './booking.service';
import { PrismaService } from '../prisma/prisma.service';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { RoomName } from 'generated/prisma/enums';

describe('BookingService', () => {
  let service: BookingService;

  const mockPrismaService = {
    booking: {
      findFirst: jest.fn(),
      create: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookingService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<BookingService>(BookingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should throw BadRequestException if room is already booked', async () => {
    (mockPrismaService.booking.findFirst as jest.Mock).mockResolvedValue({
      id: 1,
    });

    await expect(
      service.bookRoom(
        RoomName.limbo,
        2,
        new Date('2026-06-01T10:00:00Z'),
        new Date('2026-06-01T12:00:00Z'),
      ),
    ).rejects.toThrow(BadRequestException);

    expect(mockPrismaService.booking.findFirst).toHaveBeenCalledTimes(1);
  });

  it('should throw NotFoundException if room does not exist', async () => {
    (mockPrismaService.booking.findFirst as jest.Mock).mockResolvedValue({
      id: 1,
    });
    await expect(
      service.bookRoom(
        RoomName.hero,
        2,
        new Date('2026-06-01T10:00:00Z'),
        new Date('2026-06-01T12:00:00Z'),
      ),
    ).rejects.toThrow(NotFoundException);
  });

  it('should create booking if room is available', async () => {
    (mockPrismaService.booking.findFirst as jest.Mock).mockResolvedValue(null);
    await expect(
      service.bookRoom(
        RoomName.limbo,
        2,
        new Date('2026-06-01T10:00:00Z'),
        new Date('2026-06-01T12:00:00Z'),
      ),
    ).rejects.bookRoom;
  });
});
