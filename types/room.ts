export type Room = {
  room_id: number;
  theater_id: number;
  room_name: string;
  total_seats: number;
  created_at: string;
};

export type RoomPayload = {
  Theater_id: number | "";
  Room_name: string;
  Total_seats: number | "";
};
