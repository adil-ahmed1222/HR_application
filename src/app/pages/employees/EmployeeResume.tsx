import React from "react";

export default function EmployeeResume() {
  return (
    <div className="bg-white rounded shadow p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="font-bold mb-2">RESUME</div>
          <div className="mb-4 text-gray-500">There are no resume lines on this employee.</div>
          <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded font-medium">Create Resume Lines</button>
        </div>
        <div>
          <div className="font-bold mb-2">SKILLS &amp; CERTIFICATIONS</div>
          <div className="mb-4 text-gray-500 text-sm">
            You can add skills from our library to the employee profile.<br />
            If skills are missing, they can be created by an HR officer.
          </div>
          <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded font-medium">Pick a skill from the list</button>
        </div>
      </div>
    </div>
  );
}
