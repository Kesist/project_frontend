import Image from "next/image";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "../app/api/auth/[...nextauth]/authOptions";

export default async function TopMenu() {
  const session = await getServerSession(authOptions);

  return (
    <nav className="flex justify-end items-center h-16 bg-white shadow-md px-8 sticky top-0 z-50 backdrop-blur-sm bg-white/95 gap-4">
      {/* Auth Link - LEFT side */}
      {session ? (
        <Link
          href="/api/auth/signout"
          className="mr-auto px-4 py-2 text-sm font-medium text-red-600 hover:text-red-800 transition-colors duration-200"
        >
          Sign-Out
        </Link>
      ) : (
        <Link
          href="/api/auth/signin"
          className="mr-auto px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors duration-200"
        >
          Sign-In
        </Link>
      )}
      {/* Menu Items */}
      <Link
        href="http://localhost:3000/mybooking"
        className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
      >
        My Booking
      </Link>
      <Link
        href="/booking"
        className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
      >
        Booking
      </Link>
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-300">
        <Image
          src="/img/logo.png"
          alt="logo"
          width={40}
          height={40}
          className="rounded-lg"
        />
      </Link>
    </nav>
  );
}
