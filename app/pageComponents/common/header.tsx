"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { TiShoppingCart } from "react-icons/ti";
import { IoPersonCircleOutline } from "react-icons/io5";
import { IoSearchOutline } from "react-icons/io5";
import CartSheet from "./CartSheet";
import { useGetCart } from "@/app/hooks/useCart";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLogin } from "@/app/hooks/auth/useLogin";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/app/hooks/useProfile";

//configure store
const STORE_SLUG = "default";

const Header = () => {
  const pathname = usePathname();
  const { logout } = useLogin("default");
  const { data: profile, isLoading, isError } = useProfile();
  const [cartOpen, setCartOpen] = useState(false);
  const { data } = useGetCart(STORE_SLUG);
  const count = data?.items.length ?? 0;

  console.log("Profile", profile);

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

        <button
          className="text-gray-900 hover:text-gray-600 transition-colors"
          onClick={() => setCartOpen(true)}
        >
          <div className="relative">
            <TiShoppingCart size={28} />
            {count > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {count > 9 ? "9+" : count}
              </span>
            )}
          </div>
        </button>
        <CartSheet open={cartOpen} onOpenChange={setCartOpen} />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="text-gray-900 hover:text-gray-600 transition-colors">
              <IoPersonCircleOutline size={28} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href="/account">Account</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              {profile ? (
                <Button onClick={logout}>Logout</Button>
              ) : (
                <Link href="/login">Login</Link>
              )}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default Header;
