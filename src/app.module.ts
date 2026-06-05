import { Module } from '@nestjs/common';
import { RoomModule } from './Room';
import { BookingModule } from './Booking';
import { PrismaModule } from './prisma';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [RoomModule, BookingModule, PrismaModule, AuthModule, UserModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
