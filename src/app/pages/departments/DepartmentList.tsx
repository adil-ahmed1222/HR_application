import React, { useState } from "react";

const departments = [
	{
		id: 1,
		name: "Administration",
		employees: [
			{
				id: 1,
				name: "Adil Ahmed",
				job: "Founder",
				manager: "Adil Ahmed",
				workPhone: "123-456-7890",
			},
		],
	},
	{
		id: 2,
		name: "Finance",
		employees: [
			{
				id: 2,
				name: "Sara Khan",
				job: "Accountant",
				manager: "Adil Ahmed",
				workPhone: "987-654-3210",
			},
		],
	},
	// Add more departments and employees as needed
];

export default function DepartmentList() {
	const [selectedDept, setSelectedDept] = useState<number>(
		departments[0]?.id ?? 1
	);
	const [selectedEmployee, setSelectedEmployee] = useState<number | null>(null);

	const currentDept = departments.find((d) => d.id === selectedDept);
	const employees = currentDept?.employees ?? [];
	const employee = employees.find((e) => e.id === selectedEmployee);

	return (
		<div className="min-h-[70vh] bg-[#F5F6FA] px-8 pt-6">
			{/* Header */}
			<div className="flex items-center gap-3 mb-4">
				<button className="bg-[#7C5A9B] text-white px-5 py-2 rounded font-medium text-base shadow">
					New
				</button>
				<span className="text-lg font-semibold text-[#232734]">
					Departments
				</span>
				<span className="ml-1">
					<svg
						width="20"
						height="20"
						fill="none"
						viewBox="0 0 24 24"
					>
						<circle
							cx="12"
							cy="12"
							r="10"
							stroke="#232734"
							strokeWidth="2"
						/>
						<path
							d="M12 8v4l3 2"
							stroke="#232734"
							strokeWidth="2"
							strokeLinecap="round"
						/>
					</svg>
				</span>
			</div>
			{/* Department Card */}
			<div className="border rounded bg-white shadow px-6 py-5 w-[400px] mb-4">
				<div className="text-[#007b8f] text-xl font-semibold mb-4">
					{currentDept?.name}
				</div>
				<button className="bg-[#7C5A9B] text-white px-5 py-2 rounded font-medium text-base shadow">
					{employees.length} Employees
				</button>
				{/* Employee List */}
				<div className="mt-6">
					{employees.map((emp) => (
						<div
							key={emp.id}
							className={`flex items-center gap-3 py-2 px-2 rounded cursor-pointer hover:bg-[#F5F6FA] ${
								selectedEmployee === emp.id
									? "bg-[#F5F6FA] border border-[#7C5A9B]"
									: ""
							}`}
							onClick={() => setSelectedEmployee(emp.id)}
						>
							<span className="inline-block w-7 h-7 rounded bg-[#43b02a] text-white font-semibold flex items-center justify-center">
								{emp.name[0]}
							</span>
							<span className="font-medium text-[#232734]">{emp.name}</span>
						</div>
					))}
				</div>
			</div>
			{/* Employee Subpage */}
			{employee && (
				<div className="border rounded bg-white shadow px-6 py-5 w-[400px] mb-4">
					<div className="flex items-center gap-3 mb-4">
						<span className="inline-block w-10 h-10 rounded bg-[#43b02a] text-white font-semibold flex items-center justify-center text-xl">
							{employee.name[0]}
						</span>
						<span className="text-lg font-semibold text-[#232734]">
							{employee.name}
						</span>
					</div>
					<div className="mb-2 text-gray-700">
						<strong>Job:</strong> {employee.job}
					</div>
					<div className="mb-2 text-gray-700">
						<strong>Manager:</strong> {employee.manager}
					</div>
					<div className="mb-2 text-gray-700">
						<strong>Work Phone:</strong> {employee.workPhone}
					</div>
					<button className="mt-4 bg-[#7C5A9B] text-white px-5 py-2 rounded font-medium text-base shadow">
						View Details
					</button>
				</div>
			)}
		</div>
	);
}

