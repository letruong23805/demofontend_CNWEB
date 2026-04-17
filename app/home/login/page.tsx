"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Dangnhap() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const login = async () => {
    try {
      const res = await fetch("http://localhost:3000/User/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Username: username,
          Password: password,
        }),
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        alert("Đăng nhập thành công");
        if (data.user.role_id === 1) {
          router.push("/admin/Tongquan"); // trang admin
        } else {
          router.push("/home/trangchu"); // user thường
        }
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Lỗi server");
    }
  };
  return (
    <div className="pt-10 pb-10">
      <div className="w-[400px] m-auto border text-black rounded-lg p-6 backdrop-blur-md shadow-lg">
        <div className="flex justify-center mt-5 mb-5 bg-red-500 p-3 rounded-xl text-white">
          <h2 className="uppercase font-bold text-2xl">Đăng nhập</h2>
        </div>
        <h3 className="capitalize mb-1">username:</h3>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          type="text"
          className="w-full border p-1 pl-2 mt-1 mb-1 rounded-lg"
          placeholder="Nhập tên tài khoản"
        />
        <h3 className="capitalize mb-1">password:</h3>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          className="w-full border p-1 pl-2 mt-1 mb-1 rounded-lg"
          placeholder="Nhập mật khẩu"
        />
        <div className="flex justify-center">
          <button
            onClick={login}
            className=" mr-3 mt-3 px-3 bg-red-500 p-2 capitalize text-white rounded-xl hover:bg-red-600 cursor-pointer"
          >
            Đăng nhập
          </button>
          <Link href="/home/dangky">
            <button className=" ml-3 mt-3 px-4 ml-3 bg-red-500 p-2 capitalize text-white rounded-xl hover:bg-red-600 cursor-pointer">
              Đăng ký
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
