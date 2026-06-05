type RoomRules = {
  maxPeople: number;
  maxHours: number;
};

type RoomsConfiguration = {
  [key: string]: RoomRules;
};

export const roomsConfig: RoomsConfiguration = {
  limbo: { maxPeople: 10, maxHours: 8 },
  lust: { maxPeople: 3, maxHours: 6 },
  gluttony: { maxPeople: 15, maxHours: 48 },
  greed: { maxPeople: 2, maxHours: 3 },
  anger: { maxPeople: 7, maxHours: 5 },
  heresy: { maxPeople: 1, maxHours: 10 },
};
