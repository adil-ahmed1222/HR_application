import React from "react";

export default function EmployeeCertifications() {
  return (
    <div className="bg-white rounded shadow p-6">
      <div className="font-bold mb-2">CERTIFICATIONS</div>
      <table className="w-full border-t">
        <thead>
          <tr className="text-left">
            <th className="py-2 px-4 font-semibold">Certification</th>
            <th className="py-2 px-4 font-semibold">From</th>
            <th className="py-2 px-4 font-semibold">To</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-2 px-4 text-teal-700 cursor-pointer hover:underline">Add a line</td>
            <td className="py-2 px-4"></td>
            <td className="py-2 px-4"></td>
          </tr>
          <tr><td className="py-2 px-4"></td><td></td><td></td></tr>
          <tr><td className="py-2 px-4"></td><td></td><td></td></tr>
        </tbody>
      </table>
    </div>
  );
}
