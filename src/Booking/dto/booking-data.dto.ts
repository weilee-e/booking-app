import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsEnum, IsNumber } from 'class-validator';
import { RoomName } from 'generated/prisma/enums';

export class BookingDataDTO {
  @ApiProperty({ example: 'limbo' })
  @IsEnum(RoomName)
  name!: RoomName;

  @ApiProperty({ example: 2 })
  @IsNumber()
  people!: number;

  @ApiProperty({ example: '2026-06-01T10:00:00.000Z' })
  @IsDate()
  @Type(() => Date)
  startTime!: Date;

  @ApiProperty({ example: '2026-06-01T12:00:00.000Z' })
  @IsDate()
  @Type(() => Date)
  endTime!: Date;
}
