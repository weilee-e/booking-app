import { Controller, Get, Param } from '@nestjs/common';
import { RoomService } from './room.service';
import { ViewRoomDTO } from './dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags()
@Controller('rooms')
export class RoomController {
  constructor(private readonly roomService: RoomService) {}

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Find room by name' })
  @Get(':name')
  findByName(@Param('name') name: string): ViewRoomDTO {
    return this.roomService.findByName(name);
  }
}
