import React from "react";

export default function MovieCard({ item }) {
  return (
    <div className="bg-white shadow rounded p-3">
      <img
        src={item.Poster !== "N/A" ? item.Poster : "/no-poster.png"}
        className="w-full h-64 object-cover mb-2"
      />
      <h2 className="font-bold">{item.Title}</h2>
      <p className="text-sm text-gray-600">{item.Year}</p>
    </div>
  );
}
