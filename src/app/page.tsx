"use client";

import React from "react";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-yellow-100 via-orange-200 to-yellow-50 text-center p-8">
      <h1 className="text-5xl font-extrabold text-orange-900 drop-shadow-md mb-6">
        🏛️ Historic Places of Pakistan
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl leading-relaxed mb-10">
        Explore the rich history and cultural heritage of Pakistan. From forts
        to mosques, each place tells a story of its own.
      </p>
      <Link
        href="/places"
        className="px-6 py-3 rounded-full bg-orange-600 text-white font-semibold hover:bg-orange-700 transition shadow-lg"
      >
        Explore Places →
      </Link>
    </main>
  );
}
