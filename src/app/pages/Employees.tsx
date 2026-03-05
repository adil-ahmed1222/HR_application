import React, { useState } from "react";
import EmployeeDetail from "./employees/EmployeeDetail";

// Define a local Employee type and type the initial array/state
type EmpType = {
	id: number;
	name: string;
	email: string;
	workPhone?: string;
	workMobile?: string;
	workInfo?: string;
};

const initialEmployees: EmpType[] = [
	{
		id: 1,
		name: "Adil Ahmed",
		email: "adilahmed7118@gmail.co",
		workPhone: "123-456-7890",
		workMobile: "555-0001",
		workInfo: "Founder, Motorized",
	},
];

export default function Employees() {
	const [employees, setEmployees] = useState<EmpType[]>(initialEmployees);
	const [selectedId, setSelectedId] = useState<number | null>(employees[0]?.id ?? null);
	const [creating, setCreating] = useState<boolean>(false);
	const selected = employees.find((e) => e.id === selectedId) ?? undefined;

	function handleSaveNew(empData: Omit<ReturnType<typeof employees[number]>, "id">) {
		const nextId = (employees.reduce((m, e) => Math.max(m, e.id ?? 0), 0) || 0) + 1;
		const created = { id: nextId, ...empData };
		setEmployees((prev) => [...prev, created]);
		setSelectedId(created.id);
		setCreating(false);
	}

	return (
		<div className="max-w-5xl mx-auto mt-8">
			{/* Header */}
			<div className="flex items-center gap-3 mb-6">
				<button
					className="bg-[#7C5A9B] text-white px-5 py-2 rounded font-medium text-base shadow"
					onClick={() => {
						setCreating(true);
					}}
				>
					New
				</button>
				<h1 className="text-2xl font-semibold text-[#232734]">Employees</h1>
			</div>

			{/* Employee list */}
			<div className="bg-white rounded-lg shadow p-6 mb-6">
				{employees.map((emp: EmpType) => (
					<div key={emp.id} className="flex items-center justify-between gap-4 border-b last:border-b-0 py-3">
						<div className="flex items-center gap-4">
							<div className="w-12 h-12 rounded bg-[#43b02a] flex items-center justify-center text-white font-bold">
								{emp.name[0]}
							</div>
							<div>
								<div className="font-medium text-[#232734]">{emp.name}</div>
								<div className="text-sm text-gray-500">{emp.email}</div>
							</div>
						</div>
						<div className="flex items-center gap-2">
							<button
								onClick={() => {
									setSelectedId(emp.id);
									setCreating(false);
								}}
								className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300"
							>
								View
							</button>
						</div>
					</div>
				))}
			</div>

			{/* Inline details / create area — show EmployeeDetail with creating flag */}
			<div>
				<EmployeeDetail
					employee={selected}
					creating={creating}
					onCancel={() => setCreating(false)}
					onSave={(data) => handleSaveNew(data)}
				/>
			</div>
		</div>
	);
}
