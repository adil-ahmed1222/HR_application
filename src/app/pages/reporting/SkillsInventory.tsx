import React from "react";

export default function SkillsInventory() {
  return (
    <div className="bg-white rounded shadow p-6 mt-4">
      <div className="text-lg font-medium mb-4">Skills Inventory <span className="ml-2 text-gray-500">⚙️</span></div>
      <table className="w-full border-t">
        <thead>
          <tr>
            <th className="py-2 px-4">Employee</th>
            <th className="py-2 px-4">Skill Type</th>
            <th className="py-2 px-4">Skill</th>
            <th className="py-2 px-4">Skill Level</th>
            <th className="py-2 px-4">Level Progress</th>
          </tr>
        </thead>
        <tbody>
          {/* Empty state */}
        </tbody>
      </table>
      <div className="flex flex-col items-center mt-16">
        <img src="/assets/empty-folder.svg" alt="Empty" className="w-20 h-20 mb-4 opacity-60" />
        <div className="text-gray-600 text-center">
          This report will give you an overview of the skills per Employee. Create them in configuration and add them on the Employee.
        </div>
      </div>
    </div>
  );
}
