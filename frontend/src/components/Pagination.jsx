import React from "react";

export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;

  const arr = Array.from({ length: pages }, (_, i) => i + 1);

  return (
    <div className="mt-4 flex space-x-2">
      {arr.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`px-3 py-1 border rounded ${
            p === page ? "bg-blue-500 text-white" : "bg-white"
          }`}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
