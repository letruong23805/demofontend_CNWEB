"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
type Movies = {
  movie_id: number;
  title: string;
  description: string;
  duration: number;
  release_date: string;
  country: string;
  director: string;
  actors: string;
  poster: string;
  trailer_url: string;
  genres: string;
  genre_ids: string;
  status: string;
  created_at: string;
};
type Genres = {
  genre_id: number;
  genre_name: string;
};
export default function Phim() {
  const [hienthi, sethienthi] = useState<Movies[]>([]);
  const [genres, setGenres] = useState<Genres[]>([]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    fetch("http://localhost:3000/movies/all")
      .then((res) => res.json())
      .then((data) => sethienthi(data));
  }, []);
  useEffect(() => {
    fetch("http://localhost:3000/genres/all")
      .then((res) => res.json())
      .then((data) => setGenres(data))
      .catch((err) => console.log(err));
  }, []);

  const comingMovies = hienthi.filter((movie) => movie.status === "coming");
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentMovies = comingMovies.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(comingMovies.length / itemsPerPage);
  return (
    <div className="pt-10 pb-10">
      <div className="w-[1000px] m-auto">
        <div className="w-50 h-10 bg-red-500 flex items-center pl-4 rounded-lg ">
          <h2 className="uppercase font-bold ">Phim sắp chiếu</h2>
        </div>
        <div className="grid grid-cols-4 gap-4 mt-10">
          {currentMovies.length > 0 ? (
            currentMovies.map((ht) => (
              <div
                key={ht.movie_id}
                className="w-[200px] h-[420px] border overflow-hidden "
              >
                <div>
                  <img
                    src={
                      ht.poster
                        ? `http://localhost:3000${ht.poster}`
                        : "/img/default.jpg"
                    }
                    alt={ht.title}
                    className="w-full h-[230px]"
                  />
                </div>
                <div className="w-full h-[190px] text-black overflow-y-auto">
                  <h3 className="uppercase flex justify-center mt-2 font-bold">
                    {ht.title}
                  </h3>
                  <div className="flex flex-wrap">
                    <p className="whitespace-nowrap font-bold mr-1 ml-1">
                      Thể loại:
                    </p>
                    <div>
                      {ht.genres?.split(",").map((g: string, i: number) => (
                        <span
                          key={i}
                          className="bg-blue-100 text-blue-600 px-2 py-1 mr-1 rounded text-sm"
                        >
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex">
                    <p className="whitespace-nowrap font-bold mr-1 ml-1">
                      Thời lượng:
                    </p>
                    <p>{ht.duration} phút</p>
                  </div>
                  <div className="flex">
                    <p className="whitespace-nowrap font-bold mr-1 ml-1">
                      khởi chiếu:
                    </p>
                    <p>{new Date(ht.release_date).toLocaleDateString()}</p>
                  </div>
                  <div className="w-full flex justify-center">
                    <Link href={`/home/chitietphim/${ht.movie_id}`}>
                      <button className=" w-16 h-8 mt-1 bg-red-500 rounded-lg text-white cursor-pointer ">
                        Chi tiết
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center col-span-4 text-black">
              Hiện không có phim sắp chiếu
            </p>
          )}
        </div>
        {totalPages > 1 && (
          <div className="flex justify-center mt-6 space-x-2">
            {/* Prev */}
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-gray-600 text-white rounded disabled:opacity-50"
            >
              Prev
            </button>

            {/* Số trang */}
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded ${
                  currentPage === i + 1
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200"
                }`}
              >
                {i + 1}
              </button>
            ))}

            {/* Next */}
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-gray-600 text-white rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
