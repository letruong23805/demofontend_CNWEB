"use client";
import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";

type Bookings = {
  booking_id: number;
  user_id: number;
  booking_code: string;
  showtime_id: number;
  total_amount: number;
  booking_status: "pending" | "paid" | "cancelled";
  created_at: string;
};
type BookingDetail = {
  booking_detail_id: number;
  booking_id: number;
  seat_id: number;
  showtime_id: number;
};
type Seat = {
  seat_id: number;
  seat_number: string;
};

type Showtime = {
  showtime_id: number;
  start_time: string;
  movie_id: number;
};

type Movie = {
  movie_id: number;
  title: string;
};

export default function QLphong() {
  const [showmodual, setshowmodual] = useState(false);
  const [showupdate, setupdate] = useState(false);
  const [chitiet, setchitiet] = useState(false);
  const [themchitiet, setthemchitiet] = useState(false);
  const [suachitiet, setsuachitiet] = useState(false);

  const [bookings, setbookings] = useState<Bookings[]>([]);

  useEffect(() => {
    fetch("http://localhost:3000/Booking/all")
      .then((res) => res.json())
      .then((data) => setbookings(data));
  }, []);
  const [keyword, setkeyword] = useState("");
  const searchbooking = async () => {
    fetch(`http://localhost:3000/Booking/id/${keyword}`)
      .then((res) => res.json())
      .then((data) => setbookings(data));
  };

  const reload = async () => {
    try {
      const res = await fetch("http://localhost:3000/Booking/all");
      const data = await res.json();
      setbookings(data);
    } catch (err) {
      console.log(err);
    }
  };

  const [user_id, setUserId] = useState("");
  const [booking_code, setBookingCode] = useState("");
  const [showtime_id, setShowtimeId] = useState("");
  const [total_amount, setTotalAmount] = useState("");
  const [booking_status, setBookingStatus] = useState("pending");
  const Insertbooking = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:3000/Booking/insert", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          User_id: user_id,
          booking_code: booking_code,
          showtime_id: showtime_id,
          total_amount: total_amount,
          booking_status: booking_status,
        }),
      });
      const data = await res.json();
      alert(data.message);

      const reload = await fetch("http://localhost:3000/Booking/all");

      const newdata = await reload.json();
      setbookings(newdata);
      setUserId("");
      setBookingCode("");
      setShowtimeId("");
      setTotalAmount("");
      setBookingStatus("pending");
      setshowmodual(false);
    } catch (err) {
      console.log(err);
      alert("Thêm thất bại");
    }
  };

  const [updateBooking, setUpdateBooking] = useState<Bookings | null>(null);
  const Updatebooking = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!updateBooking) return;
      const res = await fetch(
        `http://localhost:3000/Booking/update/${updateBooking.booking_id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            User_id: updateBooking.user_id,
            booking_code: updateBooking.booking_code,
            showtime_id: updateBooking.showtime_id,
            total_amount: updateBooking.total_amount,
            booking_status: updateBooking.booking_status,
          }),
        },
      );
      const data = await res.json();
      alert(data.message);

      const realod = await fetch("http://localhost:3000/Booking/all");
      const newdata = await realod.json();
      setbookings(newdata);

      setupdate(false);
      setUpdateBooking(null);
    } catch (error) {
      console.error(error);
      alert("Sửa thất bại");
    }
  };
  const deletebooking = async (id: number) => {
    try {
      const token = localStorage.getItem("token");
      const confin = confirm("Bạn có chắc muốn xóa không");
      if (!confin) return;
      const res = await fetch(`http://localhost:3000/Booking/delete/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      alert(data.message);
      const reload = await fetch("http://localhost:3000/Booking/all");
      const newdata = await reload.json();
      setbookings(newdata);
    } catch (error) {
      console.error(error);
      alert("Xóa thất bại");
    }
  };

  //chitiet
  const [seats, setSeats] = useState<Seat[]>([]);
  const [showtimes, setShowtimes] = useState<Showtime[]>([]);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loadingDetails, setLoadingDetails] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3000/seats/all")
      .then((res) => res.json())
      .then((data) => setSeats(data));

    fetch("http://localhost:3000/showtimes/all")
      .then((res) => res.json())
      .then((data) => setShowtimes(data));

    fetch("http://localhost:3000/movies/all")
      .then((res) => res.json())
      .then((data) => setMovies(data));
  }, []);
  const getSeatName = (id: number | string) => {
    return (
      seats.find((s) => s.seat_id === Number(id))?.seat_number || "Không rõ"
    );
  };

  const getShowtimeName = (id: number | string) => {
    return (
      showtimes.find((s) => s.showtime_id === Number(id))?.start_time ||
      "Không rõ"
    );
  };
  const getMovieNameByShowtime = (showtime_id: number | string) => {
    const st = showtimes.find((s) => s.showtime_id === Number(showtime_id));

    if (!st) return "Không rõ";

    return movies.find((m) => m.movie_id === st.movie_id)?.title || "Không rõ";
  };
  const [bookingDetails, setBookingDetails] = useState<BookingDetail[]>([]);
  const [selectedBookingId, setSelectedBookingId] = useState<number | null>(
    null,
  );
  const [selectedSeatId, setSelectedSeatId] = useState<number | null>(null);
  const [selectedShowtimeId, setSelectedShowtimeId] = useState<number | null>(
    null,
  );
  useEffect(() => {
    if (!selectedBookingId) return;

    const fetchDetails = async () => {
      try {
        setLoadingDetails(true);

        const res = await fetch(
          `http://localhost:3000/bookingsdetails/booking/${selectedBookingId}`,
        );
        const data = await res.json();

        setBookingDetails(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingDetails(false);
      }
    };

    fetchDetails();
  }, [selectedBookingId]);

  const Insertbookdetails = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:3000/bookingsdetails/insert", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          Booking_id: selectedBookingId,
          Seat_id: selectedSeatId,
          Showtime_id: selectedShowtimeId,
        }),
      });
      const data = await res.json();
      alert(data.message);
      const realod = await fetch(
        `http://localhost:3000/bookingsdetails/booking/${selectedBookingId}`,
      );
      const newdata = await realod.json();
      setBookingDetails(newdata);

      setSelectedBookingId(null);
      setSelectedSeatId(null);
      setSelectedShowtimeId(null);
      setthemchitiet(false);
    } catch (error) {
      console.error(error);
      alert("Thêm chi tiết thất bại");
    }
  };
  const [updateBookingDetail, setUpdateBookingDetail] =
    useState<BookingDetail | null>(null);

  const Updatebookdetail = async () => {
    if (!updateBookingDetail) {
      alert("Không có chi tiết nào để sửa");
      return;
    }

    if (
      updateBookingDetail.booking_id == null ||
      updateBookingDetail.seat_id == null ||
      updateBookingDetail.showtime_id == null
    ) {
      alert("Vui lòng chọn đầy đủ Mã đặt vé, Mã ghế và Mã suất chiếu");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `http://localhost:3000/bookingsdetails/update/${updateBookingDetail.booking_detail_id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            Booking_id: updateBookingDetail.booking_id,
            Seat_id: updateBookingDetail.seat_id,
            Showtime_id: updateBookingDetail.showtime_id,
          }),
        },
      );
      const data = await res.json();
      alert(data.message);

      if (updateBookingDetail.booking_id) {
        const reload = await fetch(
          `http://localhost:3000/bookingsdetails/booking/${updateBookingDetail.booking_id}`,
        );
        const newdata = await reload.json();
        setBookingDetails(newdata);
      }

      setsuachitiet(false);
      setUpdateBookingDetail(null);
    } catch (error) {
      console.error(error);
      alert("Sửa chi tiết thất bại");
    }
  };
  const deletebookidetail = async (id: number) => {
    try {
      const token = localStorage.getItem("token");
      const confim = confirm("Bạn có chắc muốn xóa chi tiết đặt vé này?");
      if (!confim) {
        return;
      }
      const res = await fetch(
        `http://localhost:3000/bookingsdetails/delete/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const data = await res.json();
      alert(data.message);
      if (selectedBookingId) {
        const reload = await fetch(
          `http://localhost:3000/bookingsdetails/booking/${selectedBookingId}`,
        );
        const newdata = await reload.json();
        setBookingDetails(newdata);
      }
    } catch (error) {
      console.error(error);
      alert("Xóa chi tiết thất bại");
    }
  };
  return (
    <div className=" ml-10 p-10 ">
      <div className=" h-10 w-60 bg-amber-400  mb-6 flex justify-center items-center text-xl capitalize rounded">
        Quản lý đặt vé
      </div>
      <div>
        <div className="flex mb-10">
          <div className="flex">
            <input
              value={keyword}
              onChange={(e) => setkeyword(e.target.value)}
              type="text"
              placeholder="Tìm kiếm đặt vé"
              className=" w-[400px] pl-5 h-8 mr-15  rounded outline-none  border-b border-gray-400
            focus:border-b-2 focus:border-blue-600 placeholder:text-gray-600 text-black"
            />
            <button
              onClick={searchbooking}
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
              +Thêm vé xem phim{" "}
            </button>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="max-h-[480px] overflow-y-auto">
          <table className="w-full text-left border border-collapse ">
            <thead className="bg-gray-100 uppercase text-sm text-black">
              <tr>
                <th className="p-3">Mã đặt vé</th>
                <th className="p-3">Mã người dùng</th>
                <th className="p-3">Mã đặt vé</th>
                <th className="p-3">Mã suất chiếu </th>
                <th className="p-3">Tổng tiền </th>
                <th className="p-3">Trạng thái đặt vé</th>
                <th className="p-3">Thời gian tạo</th>
                <th className="p-3 text-center">thao tác </th>
              </tr>
            </thead>
            <tbody className="text-black">
              {bookings.map((b) => (
                <tr key={b.booking_id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{b.booking_id}</td>
                  <td className="p-3">{b.user_id}</td>
                  <td className="p-3">{b.booking_code}</td>
                  <td className="p-3">{b.showtime_id}</td>
                  <td className="p-3">{b.total_amount}</td>
                  <td className="p-3">{b.booking_status}</td>
                  <td className="p-3">
                    {new Date(b.created_at).toLocaleDateString()}
                  </td>
                  <td className="p-3 text-center space-x-2 flex">
                    <button
                      onClick={() => {
                        setupdate(true);
                        setUpdateBooking(b);
                      }}
                      className="px-3 py-1 bg-yellow-400 rounded hover:bg-yellow-500 text-white"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => deletebooking(b.booking_id)}
                      className="px-3 py-1 bg-red-500 rounded hover:bg-red-600 text-white"
                    >
                      Xóa
                    </button>
                    <button
                      onClick={() => {
                        setchitiet(true);
                        setSelectedBookingId(b.booking_id);
                      }}
                      className="px-3 py-1 bg-green-500 rounded hover:bg-green-600 text-white"
                    >
                      Xem chi tiết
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
              <h3 className="capitalize">Mã người dùng:</h3>
              <input
                value={user_id}
                onChange={(e) => setUserId(e.target.value)}
                type="text"
                className="border my-1 p-1 pl-2 rounded-lg w-full"
                placeholder="Nhập mã người dùng"
              />

              <h3 className="capitalize">Mã đặt vé:</h3>
              <input
                value={booking_code}
                onChange={(e) => setBookingCode(e.target.value)}
                type="text"
                placeholder="Nhập mã đặt vé"
                className="border my-1 p-1 pl-2 rounded-lg w-full"
              />
              <h3 className="capitalize">Mã suất chiếu:</h3>
              <input
                value={showtime_id}
                onChange={(e) => setShowtimeId(e.target.value)}
                type="text"
                placeholder="Nhập mã suất chiếu"
                className="border my-1 p-1 pl-2 rounded-lg w-full"
              />
              <h3>Tổng tiền</h3>
              <input
                value={total_amount}
                onChange={(e) => setTotalAmount(e.target.value)}
                placeholder="Nhập tổng tiền"
                type="text"
                className="border my-1 p-1 pl-2 rounded-lg w-full"
              />
              <h3>Trạng thái đặt vé</h3>
              <select
                value={booking_status}
                onChange={(e) => setBookingStatus(e.target.value)}
                className="border my-1 p-1 pl-2 rounded-lg w-full"
              >
                <option>Chọn trạng thái</option>
                <option value="pending">pending</option>
                <option value="paid">paid</option>
                <option value="cancelled">cancelled</option>
              </select>
              <div className="flex justify-center">
                <button
                  onClick={() => setshowmodual(false)}
                  className="w-30 bg-blue-300 m-4 h-8 capitalize hover:bg-blue-500 rounded-lg "
                >
                  hủy
                </button>
                <button
                  onClick={Insertbooking}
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
              <h3 className="capitalize">Mã người dùng:</h3>
              <input
                value={updateBooking?.user_id}
                onChange={(e) =>
                  setUpdateBooking({
                    ...updateBooking!,
                    user_id: Number(e.target.value),
                  })
                }
                type="text"
                placeholder="Nhập mà người dùng"
                className="border my-1 p-1 pl-2 rounded-lg w-full"
              />

              <h3 className="capitalize">Mã đặt vé:</h3>
              <input
                value={updateBooking?.booking_code}
                onChange={(e) =>
                  setUpdateBooking({
                    ...updateBooking!,
                    booking_code: e.target.value,
                  })
                }
                type="text"
                placeholder="Tên phòng"
                className="border my-1 p-1 pl-2 rounded-lg w-full"
              />
              <h3 className="capitalize">Mã suất chiếu:</h3>
              <input
                type="text"
                value={updateBooking?.showtime_id}
                onChange={(e) =>
                  setUpdateBooking({
                    ...updateBooking!,
                    showtime_id: Number(e.target.value),
                  })
                }
                placeholder="Tổng số ghế"
                className="border my-1 p-1 pl-2 rounded-lg w-full"
              />
              <h3>Tổng tiền</h3>
              <input
                value={updateBooking?.total_amount}
                onChange={(e) =>
                  setUpdateBooking({
                    ...updateBooking!,
                    total_amount: Number(e.target.value),
                  })
                }
                type="text"
                className="border my-1 p-1 pl-2 rounded-lg w-full"
              />
              <h3>Trạng thái đặt vé</h3>
              <select
                value={updateBooking?.booking_status}
                onChange={(e) =>
                  setUpdateBooking({
                    ...updateBooking!,
                    booking_status: e.target.value as
                      | "pending"
                      | "paid"
                      | "cancelled",
                  })
                }
                className="border my-1 p-1 pl-2 rounded-lg w-full"
              >
                <option>Chọn trạng thái</option>
                <option value="pending">pending</option>
                <option value="paid">paid</option>
                <option value="cancelled">cancelled</option>
              </select>
              <div className="flex justify-center ">
                <button
                  onClick={() => setupdate(false)}
                  className="bg-blue-400 w-20 h-10 m-5 rounded-xl text-white hover:bg-blue-700"
                >
                  Hủy
                </button>
                <button
                  onClick={Updatebooking}
                  className="bg-blue-500 w-20 h-10 m-5 rounded-xl text-white hover:bg-blue-700"
                >
                  Sửa
                </button>
              </div>
            </div>
          </div>
        )}
        {chitiet && (
          <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-lg w-[800px] max-h-[500px] overflow-y-auto p-4">
              <h2 className="text-xl font-bold text-center mb-4  text-black">
                Chi tiết đặt vé
              </h2>
              <table className="w-full text-left border border-collapse ">
                <thead className="bg-gray-100 uppercase text-sm text-black">
                  <tr>
                    <th className="p-3">Mã chi tiết đặt vé</th>
                    <th className="p-3">Mã đặt vé</th>
                    <th className="p-3">Mã ghế</th>
                    <th className="p-3">Mã suất chiếu </th>
                    <th className="p-3">Mã phim</th>

                    <th className="p-3 text-center">thao tác </th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {loadingDetails ? (
                    <tr>
                      <td colSpan={6} className="text-center p-3">
                        Đang tải dữ liệu...
                      </td>
                    </tr>
                  ) : bookingDetails.length > 0 ? (
                    bookingDetails.map((d) => (
                      <tr
                        key={d.booking_detail_id}
                        className="border-t hover:bg-gray-50"
                      >
                        <td className="p-3">{d.booking_detail_id}</td>
                        <td className="p-3">{d.booking_id}</td>
                        <td className="p-3">{getSeatName(d.seat_id)}</td>
                        <td className="p-3">
                          {getShowtimeName(d.showtime_id)}
                        </td>
                        <td className="p-3">
                          {getMovieNameByShowtime(d.showtime_id)}
                        </td>

                        <td className="p-3 text-center space-x-2 flex">
                          <button
                            onClick={() => {
                              setsuachitiet(true);
                              setUpdateBookingDetail(d);
                            }}
                            className="px-3 py-1 bg-yellow-400 rounded hover:bg-yellow-500 text-white"
                          >
                            Sửa
                          </button>

                          <button
                            onClick={() =>
                              deletebookidetail(d.booking_detail_id)
                            }
                            className="px-3 py-1 bg-red-500 rounded hover:bg-red-600 text-white"
                          >
                            Xóa
                          </button>

                          <button
                            onClick={() => setthemchitiet(true)}
                            className="px-3 py-1 bg-blue-500 rounded hover:bg-blue-600 text-white"
                          >
                            Thêm
                          </button>

                          <button
                            onClick={() => {
                              setchitiet(false);
                              setBookingDetails([]);
                              setSelectedBookingId(null);
                            }}
                            className="px-3 py-1 bg-green-500 rounded hover:bg-green-600 text-white"
                          >
                            Đóng
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : null}
                </tbody>
              </table>
              <div className="flex justify-center gap-4 mt-4">
                <button
                  onClick={() => setthemchitiet(true)}
                  className="px-4 py-2 bg-blue-500 text-white rounded"
                >
                  Thêm
                </button>

                <button
                  onClick={() => {
                    setsuachitiet(true);
                  }}
                  className="px-4 py-2 bg-yellow-500 text-white rounded"
                >
                  Sửa
                </button>

                <button
                  onClick={() => {
                    if (bookingDetails.length > 0) {
                      deletebookidetail(bookingDetails[0].booking_detail_id);
                    } else {
                      alert("Không có dữ liệu để xóa");
                    }
                  }}
                  className="px-4 py-2 bg-red-500 text-white rounded"
                >
                  Xóa
                </button>

                <button
                  onClick={() => {
                    setchitiet(false);
                    setBookingDetails([]);
                    setSelectedBookingId(null);
                  }}
                  className="px-4 py-2 bg-green-500 text-white rounded"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        )}
        {themchitiet && (
          <div className="fixed inset-0 bg-black/20 flex justify-center items-center z-50">
            <div className="w-[400px] bg-white text-black rounded-lg p-6">
              <h2 className="flex justify-center text-2xl uppercase">
                thêm Chi tiết đặt vé
              </h2>

              <h3 className="capitalize ">Mã đặt vé:</h3>
              <select
                value={selectedBookingId || ""}
                onChange={(e) => setSelectedBookingId(Number(e.target.value))}
                className="w-full border my-1 p-1 pl-2 rounded-lg"
              >
                <option value="">--Chọn đặt vé--</option>
                {bookings.map((b) => (
                  <option key={b.booking_id} value={b.booking_id}>
                    {b.booking_code} - User {b.user_id}
                  </option>
                ))}
              </select>
              <h3 className="capitalize ">Mã ghế:</h3>
              <select
                value={selectedSeatId || ""}
                onChange={(e) => setSelectedSeatId(Number(e.target.value))}
                className="w-full border my-1 p-1 pl-2 rounded-lg"
              >
                <option value="">--Chọn ghế--</option>
                {seats.map((s) => (
                  <option key={s.seat_id} value={s.seat_id}>
                    {s.seat_number}
                  </option>
                ))}
              </select>
              <h3 className="capitalize ">Mã suất chiếu:</h3>
              <select
                value={selectedShowtimeId || ""}
                onChange={(e) => setSelectedShowtimeId(Number(e.target.value))}
                className="w-full border my-1 p-1 pl-2 rounded-lg"
              >
                <option value="">--Chọn suất chiếu--</option>
                {showtimes.map((st) => (
                  <option key={st.showtime_id} value={st.showtime_id}>
                    {st.start_time} - {getMovieNameByShowtime(st.showtime_id)}
                  </option>
                ))}
              </select>
              <div className="flex justify-between mt-8">
                <button
                  onClick={Insertbookdetails}
                  className="w-[80] bg-blue-500 rounded-lg p-1 text-white cursor-pointer"
                >
                  Thêm
                </button>

                <button
                  onClick={() => setthemchitiet(false)}
                  className="w-[80] bg-emerald-500 rounded-lg p-1 text-white cursor-pointer"
                >
                  đóng
                </button>
              </div>
            </div>
          </div>
        )}
        {suachitiet && (
          <div className="fixed inset-0 bg-black/20 flex justify-center items-center z-50">
            <div className="w-[400px] bg-white text-black rounded-lg p-6">
              <h2 className="flex justify-center text-2xl uppercase">
                sửa Chi tiết đặt vé
              </h2>

              <h3 className="capitalize ">Mã đặt vé:</h3>
              <select
                value={updateBookingDetail?.booking_id || ""}
                onChange={(e) =>
                  setUpdateBookingDetail({
                    ...updateBookingDetail!,
                    booking_id: Number(e.target.value),
                  })
                }
                className="w-full border my-1 p-1 pl-2 rounded-lg"
              >
                {bookings.map((b) => (
                  <option key={b.booking_id} value={b.booking_id}>
                    {b.booking_code} - User {b.user_id}
                  </option>
                ))}
              </select>
              <h3 className="capitalize ">Mã ghế:</h3>
              <select
                value={updateBookingDetail?.seat_id || ""}
                onChange={(e) =>
                  setUpdateBookingDetail({
                    ...updateBookingDetail!,
                    seat_id: Number(e.target.value),
                  })
                }
                className="w-full border my-1 p-1 pl-2 rounded-lg"
              >
                {seats.map((s) => (
                  <option key={s.seat_id} value={s.seat_id}>
                    {s.seat_number}
                  </option>
                ))}
              </select>
              <h3 className="capitalize ">Mã suất chiếu:</h3>
              <select
                value={updateBookingDetail?.showtime_id || ""}
                onChange={(e) =>
                  setUpdateBookingDetail({
                    ...updateBookingDetail!,
                    showtime_id: Number(e.target.value),
                  })
                }
                className="w-full border my-1 p-1 pl-2 rounded-lg"
              >
                {showtimes.map((st) => (
                  <option key={st.showtime_id} value={st.showtime_id}>
                    {st.start_time} - {getMovieNameByShowtime(st.showtime_id)}
                  </option>
                ))}
              </select>
              <div className="flex justify-between mt-8">
                <button
                  onClick={Updatebookdetail}
                  className="w-[80] bg-blue-500 rounded-lg p-1 text-white cursor-pointer"
                >
                  sua
                </button>

                <button
                  onClick={() => setsuachitiet(false)}
                  className="w-[80] bg-emerald-500 rounded-lg p-1 text-white cursor-pointer"
                >
                  đóng
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
