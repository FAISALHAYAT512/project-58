"use client";

import React from "react";
import Link from "next/link";

export default function PlacesPage() {
  const places = [
    {
      name: "Lahore Fort",
      img: "https://images.unsplash.com/photo-1578926375605-eaf7559b1458",
      desc: "A UNESCO World Heritage site symbolizing the Mughal era.",
    },
    {
      name: "Badshahi Mosque",
      img: "https://images.unsplash.com/photo-1578898887932-5e2a2af9c645",
      desc: "One of the largest mosques in the world, built by Emperor Aurangzeb.",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-100 to-orange-50 p-10">
      <h1 className="text-4xl font-bold text-center text-orange-900 mb-10">
        🕌 Famous Historic Places
      </h1>
      <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {places.map((place, i) => (
          <div
            key={i}
            className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition"
          >
            <img
              src={place.img}
              alt={place.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-orange-700 mb-3">
                {place.name}
              </h2>
              <p className="text-gray-600">{place.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          href="/"
          className="px-6 py-2 rounded-full bg-orange-600 text-white font-semibold hover:bg-orange-700 transition"
        >
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
