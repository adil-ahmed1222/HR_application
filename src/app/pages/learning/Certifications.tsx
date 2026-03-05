import React from "react";

export default function LearningCertifications() {
  return (
    <div className="bg-white rounded shadow p-6 mt-4">
      <div className="flex items-center gap-2 mb-4">
        <button className="bg-[#7C5A9B] text-white px-4 py-2 rounded font-medium">New</button>
        <span className="text-lg font-medium">Certifications</span>
        <span className="ml-2 text-gray-500">⚙️</span>
      </div>
      <table className="w-full border-t">
        <thead>
          <tr>
            <th className="py-2 px-4">Employee</th>
            <th className="py-2 px-4">Certification</th>
            <th className="py-2 px-4">From</th>
            <th className="py-2 px-4">To</th>
          </tr>
        </thead>
        <tbody>
          {/* Empty state */}
        </tbody>
      </table>
    </div>
  );
}
