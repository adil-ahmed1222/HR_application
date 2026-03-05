import React from "react";

export default function EmployeePayroll() {
  return (
    <div className="bg-white rounded shadow p-6">
      <div className="flex justify-between items-center border-b pb-2 mb-4">
        <span className="font-bold text-lg">CONTRACT OVERVIEW</span>
        <a href="#" className="text-teal-700 font-semibold hover:underline">Load a Template</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Contract</span>
            <span className="text-gray-400">Not Employed</span>
          </div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Wage <span className="text-teal-700">?</span></span>
            <span>₹ 0.00</span>
          </div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Employee Type</span>
            <span>Employee</span>
          </div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Contract Type</span>
            <span className="text-gray-400">Contract Type</span>
          </div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Pay Category</span>
            <span>Employee</span>
          </div>
        </div>
        <div>
          <div className="mb-2 font-bold">SCHEDULE</div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Working Hours <span className="text-teal-700">?</span></span>
            <span>Standard 40 hours/week</span>
          </div>
        </div>
      </div>
    </div>
  );
}
