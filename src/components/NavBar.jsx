"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function NavBar() {
  return (
    <nav className="bg-indigo-600 fixed w-full z-10 top-0">
      <div className="flex items-center justify-between mx-auto max-w-7xl p-4 text-white">
        <div className="hidden md:flex items-center gap-6">
          <Link href="/home" className="hover:text-gray-200">
            Home
          </Link>
          <Link href="/add-post" className="hover:text-gray-200">
            Add Post
          </Link>
          <Link href="/following" className="hover:text-gray-200">
            Following
          </Link>
          <Link href="/profile" className="hover:text-gray-200">
            My Profile
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="px-4 py-2 bg-indigo-600 text-white"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
