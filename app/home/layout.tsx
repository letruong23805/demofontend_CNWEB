"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Đăng xuất thành công");
    router.push("/home/login");
  };
  return (
    <div>
      <div className="bg-amber-400 ">
        <div className="w-[1200px] m-auto flex uppercase justify-end">
          <Link href="/home" className="p-2 pr-5 cursor-pointer">
            tin mới & ưu đãi
          </Link>
          <Link href="/home/vecuatoi" className="p-2 pr-5 cursor-pointer">
            Vé của tôi
          </Link>
          <Link href="/home/login" className="p-2 cursor-pointer">
            đăng nhập
          </Link>
          <Link href="/home/dangky" className="p-2 cursor-pointer ">
            /đăng ký
          </Link>
          <button
            onClick={handleLogout}
            className="p-2 cursor-pointer uppercase"
          >
            đăng xuất
          </button>
        </div>
      </div>
      <div className="bg-amber-100">
        <div className="w-[1000px] m-auto flex p-2">
          <div>
            <Link href="/home/trangchu">
              <img src="/img/cgvlogo.png" alt="logo" />
            </Link>
          </div>
          <div className="uppercase text-black p-6 flex z-50">
            <div className="relative group">
              <Link href="/home" className="px-6">
                Phim
              </Link>
              <div className="absolute hidden group-hover:flex bg-white w-55 h-auto flex-col top-5 rounded-lg">
                <Link
                  href="/home/phim"
                  className="p-3  border-b-2 border-gray-300 hover:bg-amber-300 hover:rounded-lg"
                >
                  Phim đang chiếu
                </Link>
                <Link
                  href="/home/Phimsapchieu"
                  className="p-3 hover:bg-amber-300 hover:rounded-lg"
                >
                  Phim sắp chiếu
                </Link>
              </div>
            </div>
            <div className="relative group">
              <Link href="/home" className="px-6 ">
                rạp CGV
              </Link>
              <div className="absolute hidden group-hover:flex flex-col w-55 bg-white h-auto rounded-lg  ">
                <Link
                  href="/home"
                  className="p-3 border-b-2 border-gray-300 hover:bg-amber-300 hover:rounded-lg "
                >
                  tất cả các rạp CGV
                </Link>
                <Link
                  href="/home"
                  className="p-3 border-gray-300 border-b-2 hover:bg-amber-300 hover:rounded-lg "
                >
                  rạp đặc biệt
                </Link>
                <Link
                  href="/home"
                  className="p-3 hover:bg-amber-300 hover:rounded-lg"
                >
                  rạp 3d
                </Link>
              </div>
            </div>
            <div className="relative group">
              <Link href="/home" className="px-6">
                Thành viên
              </Link>
              <div className="absolute hidden group-hover:flex flex-col w-48 h-auto bg-white rounded-lg">
                <Link
                  href="/home"
                  className="p-3 border-b-2 border-gray-300 hover:bg-amber-300 hover:rounded-lg"
                >
                  tài khoản cgv
                </Link>
                <Link
                  href="/home"
                  className="p-3 border-gray-300 hover:bg-amber-300 hover:rounded-lg"
                >
                  quyền lợi
                </Link>
              </div>
            </div>
            <div className="relative group">
              <Link href="/home" className="px-6">
                cultureplex
              </Link>
              <div className="absolute hidden group-hover:flex flex-col w-60 h-auto bg-white rounded-lg">
                <Link
                  href="/home"
                  className="p-3 border-b-2 border-gray-300 hover:bg-amber-300 hover:rounded-lg"
                >
                  Quầy online
                </Link>
                <Link
                  href="/home"
                  className="p-3 border-b-2 border-gray-300 hover:bg-amber-300 hover:rounded-lg"
                >
                  Thuê rạp & vé nhóm
                </Link>
                <Link
                  href="/home"
                  className="p-3 border-b-2 border-gray-300 hover:bg-amber-300 hover:rounded-lg "
                >
                  cgv egift
                </Link>
                <Link
                  href="/home"
                  className="p-3  hover:bg-amber-300 hover:rounded-lg"
                >
                  cgv rules
                </Link>
              </div>
            </div>
          </div>
          <div>
            <Link href="/home">
              <img src="/img/mua-ve_ngay.png" alt="" className="ml-16" />
            </Link>
          </div>
        </div>
      </div>
      <div className="  bg-white">{children}</div>

      <div className="bg-amber-300 ">
        <div className="w-[1000px] m-auto h-[700px]">
          <div className="grid grid-cols-4 text-black ">
            <div className="capitalize ">
              <h3>CGV Việt Nam</h3>
              <p>Giới thiệu</p>
              <p>Tiện ịch online</p>
              <p>thẻ quà tặng</p>
              <p>tuyển dụng</p>
              <p>Liện hệ quảng cáo cgv</p>
              <p>dành cho đối tác</p>
            </div>
            <div className="capitalize">
              <h3>Điều khoản sửa dụng</h3>
              <p>Điều khoản chung</p>
              <p>Điều khoản giao dịch</p>
              <p>chính sách thanh toán</p>
              <p>chính sách bảo mật</p>
              <p>những quy định tại rạp phim</p>
              <p>câu hỏi thường gặp</p>
            </div>
            <div className="capitalize">
              <h3>kết nối với chúng tôi</h3>
              <p>Giới thiệu</p>
              <p>Tiện ịch online</p>
              <p>thẻ quà tặng</p>
              <p>tuyển dụng</p>
              <p>Liện hệ quảng cáo cgv</p>
              <p>dành cho đối tác</p>
            </div>
            <div className="capitalize">
              <h3>chăm sóc khách hàng</h3>
              <p>Hotline: 1900 6017</p>
              <p>
                Giờ làm việc: 8:00 - 22:00 (Tất cả các ngày bao gồm cả Lễ Tết)
              </p>
              <p>Email hỗ trợ: hoidap@cgv.vn</p>
            </div>
          </div>
          <div className="flex justify-center p-6">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119231.92226517899!2d105.9373107!3d20.9526127!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135af3a2d2c0de5%3A0x3698ecf57fc4c699!2sCGV%20ECOPARK%20H%C6%AFNG%20Y%C3%8AN!5e0!3m2!1svi!2s!4v1773131645290!5m2!1svi!2s"
              width="1000"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-lg shadow-lg"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
