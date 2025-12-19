"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { TiShoppingCart } from "react-icons/ti";
import { IoPersonCircleOutline } from "react-icons/io5";
import { IoSearchOutline } from "react-icons/io5";

const Header = () => {
  const pathname = usePathname();

  return (
    <div
      className={`flex justify-between items-center px-6 md:px-10 w-full z-50  h-24 shadow-md bg-white backdrop-blur-md`}
    >
      <div className="flex items-center">
        <Link href="/">
          <Image
            className="block"
            src={"/DapperTonesLogo.png"}
            alt="Company Logo"
            width={300}
            height={100}
          />
        </Link>
      </div>

      <div className="flex items-center space-x-4">
        <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2">
          <IoSearchOutline className="text-gray-900 mr-2" size={20} />
          <input
            type="text"
            placeholder="Search products..."
            className="bg-transparent outline-none text-sm w-64 text-gray-600"
          />
        </div>

        <button className="text-gray-900 hover:text-gray-600 transition-colors">
          <TiShoppingCart size={28} />
        </button>

        <button className="text-gray-900 hover:text-gray-600 transition-colors">
          <IoPersonCircleOutline size={28} />
        </button>
      </div>
    </div>
  );
};

export default Header;
