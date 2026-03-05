import React from "react";

export default function TrainingAttendances() {
  return (
    <div className="bg-white rounded shadow p-6 mt-4">
      <div className="flex items-center gap-2 mb-4">
        <button className="bg-[#7C5A9B] text-white px-4 py-2 rounded font-medium">New</button>
        <span className="text-lg font-medium">Training Attendances</span>
        <span className="ml-2 text-gray-500">⚙️</span>
      </div>
      <table className="w-full border-t">
        <thead>
          <tr>
            <th className="py-2 px-4">Employee</th>
            <th className="py-2 px-4">Training Title</th>
            <th className="py-2 px-4">Date</th>
            <th className="py-2 px-4">Resume Section</th>
            <th className="py-2 px-4">Certificate</th>
          </tr>
        </thead>
        <tbody>
          {/* Empty state */}
        </tbody>
      </table>
    </div>
  );
}
