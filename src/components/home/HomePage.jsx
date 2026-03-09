"use client";

import { useSession, signOut } from "next-auth/react";

export default function HomePage() {
  const { data: session } = useSession();

  return (
    <div className="flex flex-col min-h-screen justify-center items-center bg-zinc-50 font-sans px-4 sm:px-6 md:px-8">
      <h2 className="text-gray-600">Welcome {session?.user?.name}</h2>
      <p className="text-gray-600">Email:{session?.user?.email}</p>
    </div>
  );
}
