import React from "react";

export default function EmployeePersonal() {
  return (
    <div className="bg-white rounded shadow p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="font-bold mb-2">PRIVATE CONTACT</div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Email</span>
            <span className="text-gray-400">e.g. myprivateemail@example.com</span>
          </div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Phone</span>
            <span></span>
          </div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Bank Accounts <span className="text-teal-700">?</span></span>
            <span></span>
          </div>
          <div className="font-bold mt-6 mb-2">EMERGENCY CONTACT</div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Contact</span>
            <span></span>
          </div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Phone</span>
            <span></span>
          </div>
          <div className="font-bold mt-6 mb-2">CITIZENSHIP</div>
        </div>
        <div>
          <div className="font-bold mb-2">PERSONAL INFORMATION</div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Legal Name</span>
            <span>Administrator</span>
          </div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Birthday</span>
            <span></span>
          </div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Place of Birth</span>
            <span>City &mdash; Country</span>
          </div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Gender <span className="text-teal-700">?</span></span>
            <span></span>
          </div>
          <div className="font-bold mt-6 mb-2">VISA &amp; WORK PERMIT</div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Visa No</span>
            <span></span>
          </div>
          <div className="mb-2 flex">
            <span className="font-semibold w-40">Work Permit No</span>
            <span></span>
          </div>
          <div className="mb-2 flex items-center">
            <span className="font-semibold w-40">Document</span>
            <button className="bg-gray-200 text-gray-700 px-4 py-1 rounded font-medium ml-2">Upload your file</button>
          </div>
          <div className="font-bold mt-6 mb-2">LOCATION</div>
        </div>
      </div>
    </div>
  );
}
