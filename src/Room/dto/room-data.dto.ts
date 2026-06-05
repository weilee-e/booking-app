import { IsInt, Max, Min } from 'class-validator';
import { RoomName } from './room-names.dto';

export class RoomDataDTO {
  name!: RoomName;

  @IsInt()
  @Min(1)
  @Max(15)
  people!: number;

  startTime!: string;

  endTime!: string;
}
