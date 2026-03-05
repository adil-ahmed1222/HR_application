import React, { useState } from "react";

export default function EmployeeNew() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    workPhone: "",
    workMobile: "",
    department: "",
    jobPosition: "",
    jobTitle: "",
    manager: "",
    workAddress: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Submit logic here
    alert("Employee created!");
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded shadow p-8 mt-8">
      <h2 className="text-2xl font-semibold text-[#232734] mb-6">Add New Employee</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-4">
          <div className="flex flex-col flex-1">
            <label className="font-medium text-gray-700 mb-1">Name</label>
            <input name="name" value={form.name} onChange={handleChange} className="border rounded px-3 py-2" required />
          </div>
          <div className="flex flex-col flex-1">
            <label className="font-medium text-gray-700 mb-1">Email</label>
            <input name="email" value={form.email} onChange={handleChange} className="border rounded px-3 py-2" required />
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col flex-1">
            <label className="font-medium text-gray-700 mb-1">Work Phone</label>
            <input name="workPhone" value={form.workPhone} onChange={handleChange} className="border rounded px-3 py-2" />
          </div>
          <div className="flex flex-col flex-1">
            <label className="font-medium text-gray-700 mb-1">Work Mobile</label>
            <input name="workMobile" value={form.workMobile} onChange={handleChange} className="border rounded px-3 py-2" />
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col flex-1">
            <label className="font-medium text-gray-700 mb-1">Department</label>
            <input name="department" value={form.department} onChange={handleChange} className="border rounded px-3 py-2" />
          </div>
          <div className="flex flex-col flex-1">
            <label className="font-medium text-gray-700 mb-1">Job Position</label>
            <input name="jobPosition" value={form.jobPosition} onChange={handleChange} className="border rounded px-3 py-2" />
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col flex-1">
            <label className="font-medium text-gray-700 mb-1">Job Title</label>
            <input name="jobTitle" value={form.jobTitle} onChange={handleChange} className="border rounded px-3 py-2" />
          </div>
          <div className="flex flex-col flex-1">
            <label className="font-medium text-gray-700 mb-1">Manager</label>
            <input name="manager" value={form.manager} onChange={handleChange} className="border rounded px-3 py-2" />
          </div>
        </div>
        <div>
          <label className="font-medium text-gray-700 mb-1">Work Address</label>
          <input name="workAddress" value={form.workAddress} onChange={handleChange} className="border rounded px-3 py-2 w-full" />
        </div>
        <div className="pt-4">
          <button type="submit" className="bg-[#7C5A9B] text-white px-6 py-2 rounded font-semibold shadow hover:bg-[#6a4882] transition">
            Create Employee
          </button>
        </div>
      </form>
    </div>
  );
}
