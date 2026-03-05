import React from "react";

export default function DepartmentSubpage({ name, employeeCount }: { name: string; employeeCount: number }) {
  return (
    <div className="bg-white border rounded shadow p-8 max-w-xl mx-auto mt-8">
      <div className="text-[#007b8f] text-xl font-semibold mb-6">{name}</div>
      <button className="bg-[#7C5A9B] text-white px-6 py-3 rounded font-medium text-base">
        {employeeCount} Employees
      </button>
    </div>
  );
}
