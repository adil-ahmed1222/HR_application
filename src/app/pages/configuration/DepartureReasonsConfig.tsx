import React from "react";

const rows = ["Fired", "Resigned", "Retired"];

export default function ConfigurationDepartureReasons() {
  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <button className="bg-[#7C5A9B] text-white px-4 py-2 rounded">New</button>
        <h1 className="text-xl font-semibold text-[#232734]">
          Departure Reasons{" "}
          <span className="text-gray-400">⚙️</span>
        </h1>
        <div className="flex-1 flex justify-center">
          <input
            className="w-1/2 border rounded px-3 py-2"
            placeholder="Search..."
          />
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <div className="divide-y">
          {rows.map((r, i) => (
            <div key={i} className="flex items-center py-3">
              <div className="w-8 text-center">☐</div>
              <div className="flex-1">{r}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
