import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { BookingService } from './booking.service';
import { BookingDataDTO } from './dto';
import { Booking } from 'generated/prisma/client';
import { JwtGuard } from 'src/auth/jwt';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('booking')
@Controller('book')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Book a room' })
  @UseGuards(JwtGuard)
  @Post()
  bookRoom(@Body() dto: BookingDataDTO): Promise<Booking> {
    return this.bookingService.bookRoom(
      dto.name,
      dto.people,
      dto.startTime,
      dto.endTime,
    );
  }
}
