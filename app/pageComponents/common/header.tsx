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
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLogin } from "@/app/hooks/auth/useLogin";
import { useProfile } from "@/app/hooks/useProfile";
import { env } from "@/lib/env";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  IconLogin,
  IconLogout,
  IconNotification,
  IconSettings,
  IconUserCircle,
} from "@tabler/icons-react";

const STORE_SLUG = env.STORE_SLUG;

const getDisplayName = (
  firstName?: string | null,
  lastName?: string | null,
  email?: string | null,
) => {
  const composed = `${firstName ?? ""} ${lastName ?? ""}`.trim();
  return composed || email || "Guest user";
};

const getInitials = (name: string) => {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
    .slice(0, 2);
  return initials || "NA";
};

const Header = () => {
  const { logout, loading: logoutLoading } = useLogin(STORE_SLUG);
  const { profile, profileLoading } = useProfile();
  const [cartOpen, setCartOpen] = useState(false);
  const { data } = useGetCart(STORE_SLUG);
  const count = data?.items.length ?? 0;

  const displayName = getDisplayName(
    profile?.firstName,
    profile?.lastName,
    profile?.email,
  );
  const email = profile?.email ?? "—";
  const avatarSrc = profile?.avatar || "/avatars/shadcn.jpg";
  const initials = getInitials(displayName);

  const isLoggedInUser = !profileLoading && !!profile;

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
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            align="end"
          >
            {isLoggedInUser ? (
              <>
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <Avatar className="h-8 w-8 rounded-lg">
                      <AvatarImage src={avatarSrc} alt={displayName} />
                      <AvatarFallback className="rounded-lg">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-medium">
                        {displayName}
                      </span>
                      <span className="text-muted-foreground truncate text-xs">
                        {email}
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem asChild>
                    <a href={"/account"} className="flex items-center gap-2">
                      <IconUserCircle />
                      Account
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <a href={"/"} className="flex items-center gap-2">
                      <IconSettings />
                      Settings
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem disabled>
                    <IconNotification />
                    Notifications
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
              </>
            ) : (
              <>
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <IoPersonCircleOutline size={40} />
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-medium">
                        {displayName}
                      </span>
                      <span className="text-muted-foreground truncate text-xs">
                        Not logged in
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
              </>
            )}
            {isLoggedInUser ? (
              <DropdownMenuItem onClick={logout} disabled={logoutLoading}>
                <IconLogout />
                Log out
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem>
                <a href={"/login"} className="flex items-center gap-2 w-full">
                  <IconLogin />
                  Log in
                </a>
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default Header;
