"use client";
import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
type Room = {
  room_id: number;
  theater_id: number;
  room_name: string;
  total_seats: number;
  created_at: string;
};
type Theater = {
  theater_id: number;
  name: string;
  address: string;
  phone: string;
  created_at: string;
};

export default function QLphong() {
  const [theaters, setTheaters] = useState<Theater[]>([]);
  useEffect(() => {
    fetch("http://localhost:3000/theater/All")
      .then((res) => res.json())
      .then((data) => setTheaters(data));
  }, []);

  const [showmodual, setshowmodual] = useState(false);
  const [showupdate, setupdate] = useState(false);
  //hiện thị tất cả
  const [rooms, setrooms] = useState<Room[]>([]);
  useEffect(() => {
    fetch("http://localhost:3000/rooms/all")
      .then((res) => res.json())
      .then((data) => {
        setrooms(data);
      });
  }, []);

  const reload = async () => {
    try {
      const res = await fetch("http://localhost:3000/rooms/all");
      const data = await res.json();
      setrooms(data);
    } catch (err) {
      console.log(err);
    }
  };
  //tìm kiếm theo tên
  const [keyword, setkeyword] = useState("");
  const searchroom = () => {
    fetch(`http://localhost:3000/rooms/name?name=${keyword}`)
      .then((res) => res.json())
      .then((data) => {
        setrooms(data);
      });
  };
  //thêm
  const [theater_id, settheater_id] = useState<number | "">("");
  const [room_name, setroom_name] = useState("");
  const [total_seats, settotal_seats] = useState<number | "">("");

  const InsertRoom = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:3000/rooms/Insert", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          Theater_id: theater_id,
          Room_name: room_name,
          Total_seats: total_seats,
        }),
      });

      const data = await res.json();
      alert(data.message);

      // load lại danh sách
      const reload = await fetch("http://localhost:3000/rooms/all");
      const roomsdata = await reload.json();
      setrooms(roomsdata);

      // reset form
      setshowmodual(false);
      settheater_id("");
      setroom_name("");
      settotal_seats("");
    } catch (error) {
      console.error(error);
      alert("Thêm phòng thất bại");
    }
  };
  //sửa
  const [editRoom, setEditRoom] = useState<Room | null>(null);
  const UpdateRoom = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `http://localhost:3000/rooms/update/${editRoom?.room_id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            Theater_id: editRoom?.theater_id,
            Room_name: editRoom?.room_name,
            Total_seats: editRoom?.total_seats,
          }),
        },
      );
      const data = await res.json();
      alert(data.message);

      const reload = await fetch("http://localhost:3000/rooms/all");
      const newdata = await reload.json();
      setrooms(newdata);

      setupdate(false);
      setEditRoom(null);
    } catch (error) {
      console.error(error);
      alert("Cập nhật thất bại ");
    }
  };

  //xóa
  const deleteRoom = async (id: number) => {
    const confirmDelete = confirm("Bạn có chắc muốn xóa phòng này không");
    if (!confirmDelete) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:3000/rooms/delete/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      alert(data.message);

      setrooms(rooms.filter((room) => room.room_id !== id));
    } catch (error) {
      console.error(error);
      alert("Xóa thất bại");
    }
  };
  return (
    <div className=" ml-10 p-10 ">
      <div className=" h-10 w-60 bg-amber-400  mb-6 flex justify-center items-center text-xl capitalize rounded">
        Quản lý phòng chiếu phim
      </div>
      <div>
        <div className="flex mb-10">
          <div className="flex">
            <input
              value={keyword}
              onChange={(e) => setkeyword(e.target.value)}
              type="text"
              placeholder="Tìm kiếm phòng chiếu phim"
              className=" w-[400px] pl-5 h-8 mr-15  rounded outline-none  border-b border-gray-400
            focus:border-b-2 focus:border-blue-600 placeholder:text-gray-600 text-black"
            />
            <button
              onClick={searchroom}
              className="bg-blue-600 hover:bg-blue-700 w-25 h-8 rounded cursor-pointer"
            >
              Tìm kiếm
            </button>
            <RefreshCw
              onClick={reload}
              className=" ml-12 bg-blue-600 w-20 h-8 rounded-lg cursor-pointer"
            ></RefreshCw>
          </div>

          <div className="flex ml-60 ">
            <button
              onClick={() => setshowmodual(true)}
              className="capitalize h-8 w-50 bg-blue-500 rounded cursor-pointer hover:bg-blue-700"
            >
              +Thêm phòng chiếu phim{" "}
            </button>
          </div>
        </div>
      </div>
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
                      onClick={() => {
                        setEditRoom(room);
                        setupdate(true);
                      }}
                      className="px-3 py-1 bg-yellow-400 rounded hover:bg-yellow-500 text-white"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => deleteRoom(room.room_id)}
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
        {showmodual && (
          <div className="fixed inset-0 bg-black/20 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg w-[400px]  text-black">
              <h2 className="text-xl flex justify-center font-semibold mb-4">
                Thêm phòng chiếu phim
              </h2>
              <h3 className="capitalize">theater_id:</h3>
              <select
                value={theater_id}
                onChange={(e) =>
                  settheater_id(
                    e.target.value === "" ? "" : Number(e.target.value),
                  )
                }
                className="border my-1 p-1 pl-2 rounded-lg w-full"
              >
                <option value=""></option>
                {theaters.map((t) => (
                  <option key={t.theater_id} value={t.theater_id}>
                    Phòng {t.theater_id}
                  </option>
                ))}
              </select>

              <h3 className="capitalize">room_name:</h3>
              <input
                value={room_name}
                onChange={(e) => setroom_name(e.target.value)}
                type="text"
                placeholder="Tên phòng"
                className="border my-1 p-1 pl-2 rounded-lg w-full"
              />
              <h3 className="capitalize">total_seats:</h3>
              <input
                type="text"
                value={total_seats}
                onChange={(e) => settotal_seats(Number(e.target.value))}
                placeholder="Tổng số ghế"
                className="border my-1 p-1 pl-2 rounded-lg w-full"
              />
              <div className="flex justify-center">
                <button
                  onClick={() => setshowmodual(false)}
                  className="w-30 bg-blue-300 m-4 h-8 capitalize hover:bg-blue-500 rounded-lg "
                >
                  hủy
                </button>
                <button
                  onClick={InsertRoom}
                  className="w-30 bg-blue-500 m-4 h-8 capitalize hover:bg-blue-700 rounded-lg"
                >
                  Thêm
                </button>
              </div>
            </div>
          </div>
        )}
        {showupdate && (
          <div className="fixed inset-0 bg-black/20 flex justify-center items-center z-50">
            <div className="w-[400px] bg-white text-black rounded-lg p-6">
              <h2 className="flex justify-center font-bold uppercase ">
                Sửa thông tin phòng chiếu
              </h2>
              <h3 className="capitalize my-2">theater_id</h3>
              <input
                value={editRoom?.theater_id}
                onChange={(e) =>
                  setEditRoom({
                    ...editRoom!,
                    theater_id: Number(e.target.value),
                  })
                }
                className="pl-3 border rounded-lg w-full py-1 "
                type="text"
                placeholder="Nhập id rạp chiếu"
              />
              <h3 className="capitalize my-2 ">room_name</h3>
              <input
                value={editRoom?.room_name}
                onChange={(e) =>
                  setEditRoom({ ...editRoom!, room_name: e.target.value })
                }
                className="pl-3 border rounded-lg w-full py-1"
                type="text"
                placeholder="Nhập tên phòng chiếu"
              />
              <h3 className="capitalize my-2">total_seats</h3>
              <input
                value={editRoom?.total_seats}
                onChange={(e) =>
                  setEditRoom({
                    ...editRoom!,
                    total_seats: Number(e.target.value),
                  })
                }
                className="pl-3 border rounded-lg w-full py-1"
                type="text"
                placeholder="Nhập số ghế "
              />
              <div className="flex justify-center ">
                <button
                  onClick={() => setupdate(false)}
                  className="bg-blue-400 w-20 h-10 m-5 rounded-xl text-white hover:bg-blue-700"
                >
                  Hủy
                </button>
                <button
                  onClick={UpdateRoom}
                  className="bg-blue-500 w-20 h-10 m-5 rounded-xl text-white hover:bg-blue-700"
                >
                  Sửa
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
