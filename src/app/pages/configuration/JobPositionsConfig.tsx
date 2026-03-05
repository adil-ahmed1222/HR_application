import React from "react";

const rows = [
  { id: 1, name: "Position A", dept: "Administration" },
  { id: 2, name: "Position B", dept: "Finance" },
];

export default function ConfigurationJobPositions() {
  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <button className="bg-[#7C5A9B] text-white px-4 py-2 rounded">New</button>
        <h1 className="text-xl font-semibold text-[#232734]">
          Job Positions{" "}
          <span className="text-gray-400" role="img" aria-label="settings">
            ⚙️
          </span>
        </h1>
        <div className="flex-1 flex justify-center">
          <input
            className="w-1/2 border rounded px-3 py-2"
            placeholder="Search..."
          />
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <table className="w-full">
          <thead className="text-sm text-gray-600 border-b">
            <tr>
              <th className="py-3 pl-3">Job Position</th>
              <th className="py-3">Department</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={2}
                  className="py-20 text-center text-gray-500"
                >
                  <img
                    src="/assets/empty.png"
                    alt="empty"
                    className="mx-auto mb-4 w-20 h-20"
                  />
                  <div className="text-lg font-semibold">
                    No job positions
                  </div>
                  <div className="text-teal-600 mt-2 cursor-pointer">
                    Create a job position
                  </div>
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id} className="odd:bg-white even:bg-gray-50">
                  <td className="py-4 pl-3">{r.name}</td>
                  <td className="py-4">{r.dept}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
