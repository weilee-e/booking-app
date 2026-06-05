import { Injectable, NotFoundException } from '@nestjs/common';
import { ViewRoomDTO, roomsConfig } from './dto';

@Injectable()
export class RoomService {
  constructor() {}
  findByName(nameRoom: string): ViewRoomDTO {
    const room = roomsConfig[nameRoom];

    if (!room) {
      throw new NotFoundException('Room not found');
    }

    return {
      name: nameRoom,
      ...room,
    };
  }
}
