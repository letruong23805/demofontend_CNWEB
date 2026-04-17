import { Room, RoomPayload } from "@/types/room";

const BASE_URL = "http://localhost:3000/rooms";

// GET ALL
export const getAllRooms = async (): Promise<Room[]> => {
  const res = await fetch(`${BASE_URL}/all`);
  return await res.json();
};

// SEARCH
export const searchRoomsByName = async (name: string): Promise<Room[]> => {
  const res = await fetch(`${BASE_URL}/name?name=${name}`);
  return await res.json();
};

// INSERT
export const insertRoom = async (
  data: RoomPayload,
): Promise<{ message: string }> => {
  const res = await fetch(`${BASE_URL}/Insert`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return await res.json();
};

// UPDATE
export const updateRoom = async (
  id: number,
  data: RoomPayload,
): Promise<{ message: string }> => {
  const res = await fetch(`${BASE_URL}/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return await res.json();
};

// DELETE
export const deleteRoomById = async (
  id: number,
): Promise<{ message: string }> => {
  const res = await fetch(`${BASE_URL}/delete/${id}`, {
    method: "DELETE",
  });
  return await res.json();
};
