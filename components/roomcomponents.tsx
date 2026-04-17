"use client";
import { useState } from "react";

// ===== TYPE =====
type Room = {
  room_id: number;
  theater_id: number;
  room_name: string;
  total_seats: number;
  created_at: string;
};

type RoomPayload = {
  Theater_id: number | "";
  Room_name: string;
  Total_seats: number | "";
};

// ===== PROPS =====
type Props = {
  rooms: Room[];
  onDelete: (id: number) => void;
  onEditClick: (room: Room) => void;

  showAdd: boolean;
  setShowAdd: (v: boolean) => void;
  onAdd: (data: RoomPayload) => void;

  showEdit: boolean;
  setShowEdit: (v: boolean) => void;
  editRoom: Room | null;
  setEditRoom: React.Dispatch<React.SetStateAction<Room | null>>;
  onUpdate: () => void;
};

export default function RoomManager({
  rooms,
  onDelete,
  onEditClick,
  showAdd,
  setShowAdd,
  onAdd,
  showEdit,
  setShowEdit,
  editRoom,
  setEditRoom,
  onUpdate,
}: Props) {
  const [theater_id, settheater_id] = useState<number | "">("");
  const [room_name, setroom_name] = useState("");
  const [total_seats, settotal_seats] = useState<number | "">("");

  return (
    <>
      {/* TABLE */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="max-h-[480px] overflow-y-auto">
          <table className="w-full text-left border border-collapse ">
            <thead className="bg-gray-100 uppercase text-sm text-black">
              <tr>
                <th className="p-3">id</th>
                <th className="p-3">id rạp</th>
                <th className="p-3">Tên phòng</th>
                <th className="p-3">Tổng số ghế </th>
                <th className="p-3">ngày tạo </th>
                <th className="p-3 text-center">thao tác </th>
              </tr>
            </thead>
            <tbody className="text-black">
              {rooms.map((room) => (
                <tr key={room.room_id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{room.room_id}</td>
                  <td className="p-3">{room.theater_id}</td>
                  <td className="p-3">{room.room_name}</td>
                  <td className="p-3">{room.total_seats}</td>
                  <td className="p-3">
                    {new Date(room.created_at).toLocaleDateString()}
                  </td>
                  <td className="p-3 text-center space-x-2">
                    <button
                      onClick={() => onEditClick(room)}
                      className="px-3 py-1 bg-yellow-400 rounded hover:bg-yellow-500 text-white"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => onDelete(room.room_id)}
                      className="px-3 py-1 bg-red-500 rounded hover:bg-red-600 text-white"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MODAL ADD */}
        {showAdd && (
          <div className="fixed inset-0 bg-black/20 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg w-[400px] text-black">
              <h2 className="text-xl flex justify-center font-semibold mb-4">
                Thêm phòng chiếu phim
              </h2>

              <input
                placeholder="Id rạp"
                className="border my-1 p-1 pl-2 rounded-lg w-full"
                value={theater_id}
                onChange={(e) => settheater_id(Number(e.target.value))}
              />
              <input
                placeholder="Tên phòng"
                className="border my-1 p-1 pl-2 rounded-lg w-full"
                value={room_name}
                onChange={(e) => setroom_name(e.target.value)}
              />
              <input
                placeholder="Tổng số ghế"
                className="border my-1 p-1 pl-2 rounded-lg w-full"
                value={total_seats}
                onChange={(e) => settotal_seats(Number(e.target.value))}
              />

              <div className="flex justify-center">
                <button
                  onClick={() => setShowAdd(false)}
                  className="w-30 bg-blue-300 m-4 h-8 rounded-lg"
                >
                  hủy
                </button>
                <button
                  onClick={() =>
                    onAdd({
                      Theater_id: theater_id,
                      Room_name: room_name,
                      Total_seats: total_seats,
                    })
                  }
                  className="w-30 bg-blue-500 m-4 h-8 rounded-lg"
                >
                  Thêm
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL EDIT */}
        {showEdit && editRoom && (
          <div className="fixed inset-0 bg-black/20 flex justify-center items-center z-50">
            <div className="w-[400px] bg-white text-black rounded-lg p-6">
              <input
                value={editRoom.theater_id}
                onChange={(e) =>
                  setEditRoom({
                    ...editRoom,
                    theater_id: Number(e.target.value),
                  })
                }
                className="border w-full mb-2"
              />
              <input
                value={editRoom.room_name}
                onChange={(e) =>
                  setEditRoom({
                    ...editRoom,
                    room_name: e.target.value,
                  })
                }
                className="border w-full mb-2"
              />
              <input
                value={editRoom.total_seats}
                onChange={(e) =>
                  setEditRoom({
                    ...editRoom,
                    total_seats: Number(e.target.value),
                  })
                }
                className="border w-full mb-2"
              />

              <div className="flex justify-center">
                <button onClick={() => setShowEdit(false)}>Hủy</button>
                <button onClick={onUpdate}>Sửa</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
