import React from "react";

export default function MovieCard({ item }) {
  return (
    <div className="bg-white rounded shadow p-3 flex flex-col">
      <img
        src={item.Poster !== "N/A" ? item.Poster : "/no-poster.png"}
        className="w-full h-64 object-cover rounded"
        alt={item.Title}
      />
      <h2 className="font-bold mt-2">{item.Title}</h2>
      <p className="text-sm text-gray-600">{item.Year}</p>
    </div>
  );
}
