// import Link from "next/link";
// export default function Dangnhap() {
//   return (
//     <div className="pt-10 pb-10">
//       <div className="w-[400px] m-auto border text-black rounded-lg p-6 backdrop-blur-md shadow-lg">
//         <div className="flex justify-center mt-5 mb-5 bg-red-500 p-3 rounded-xl text-white">
//           <h2 className="uppercase font-bold text-2xl">Đăng ký</h2>
//         </div>
//         <h3 className="capitalize mb-1">username:</h3>
//         <input
//           type="text"
//           className="w-full border p-1 pl-2 mt-1 mb-1 rounded-lg"
//           placeholder="Nhập tên tài khoản"
//         />
//         <h3 className="capitalize mb-1">email:</h3>
//         <input
//           type="password"
//           className="w-full border p-1 pl-2 mt-1 mb-1 rounded-lg"
//           placeholder="Nhập email của bạn "
//         />
//         <h3 className="capitalize mb-1">password:</h3>
//         <input
//           type="password"
//           className="w-full border p-1 pl-2 mt-1 mb-1 rounded-lg"
//           placeholder="Nhập mật khẩu"
//         />
//         <div className="flex justify-center">
//           <Link href={"/home/login"}>
//             <button className=" mr-3 mt-3 px-3 bg-red-500 p-2 capitalize text-white rounded-xl hover:bg-red-600 cursor-pointer">
//               Đăng nhập
//             </button>
//           </Link>
//           <button className=" ml-3 mt-3 px-4 ml-3 bg-red-500 p-2 capitalize text-white rounded-xl hover:bg-red-600 cursor-pointer">
//             Đăng ký
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Dangky() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      const res = await fetch("http://localhost:3000/User/insert", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Username: username,
          Email: email,
          Password: password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);

        alert("Đăng ký thành công");

        router.push("/home/login");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Lỗi kết nối server");
    }
  };

  return (
    <div className="pt-10 pb-10">
      <div className="w-[400px] m-auto border text-black rounded-lg p-6 shadow-lg">
        <div className="flex justify-center mt-5 mb-5 bg-red-500 p-3 rounded-xl text-white">
          <h2 className="uppercase font-bold text-2xl">Đăng ký</h2>
        </div>

        <h3>Username:</h3>
        <input
          placeholder="Nhập tên đăng ký"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border p-2 mb-2 rounded"
        />

        <h3>Email:</h3>
        <input
          placeholder="Nhập email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 mb-2 rounded"
        />

        <h3>Password:</h3>
        <input
          placeholder="Nhập mật khẩu"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 mb-2 rounded"
        />

        <div className="flex justify-center">
          <Link href={"/home/login"}>
            <button className="mr-3 mt-3 px-3 bg-red-500 p-2 text-white rounded-xl">
              Đăng nhập
            </button>
          </Link>

          <button
            onClick={handleRegister}
            className="ml-3 mt-3 px-4 bg-red-500 p-2 text-white rounded-xl"
          >
            Đăng ký
          </button>
        </div>
      </div>
    </div>
  );
}
