-- CreateEnum
CREATE TYPE "room_name" AS ENUM ('limbo', 'lust', 'gluttony', 'greed', 'anger', 'heresy');

-- CreateEnum
CREATE TYPE "status" AS ENUM ('booked', 'free');

-- CreateTable
CREATE TABLE "booking" (
    "id" SERIAL NOT NULL,
    "room_name" "room_name" NOT NULL,
    "start_time" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "end_time" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "booking_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "room" (
    "name" "room_name" NOT NULL,
    "max_people" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "room_name_key" ON "room"("name");

-- AddForeignKey
ALTER TABLE "booking" ADD CONSTRAINT "booking_room_name_fkey" FOREIGN KEY ("room_name") REFERENCES "room"("name") ON DELETE RESTRICT ON UPDATE CASCADE;
