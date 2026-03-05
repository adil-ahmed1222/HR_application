import React from "react";

const rows = [
	{ id: 1, name: "Standard 40 hours/week", value: "100.00", type: "Fully Fixed" },
];

export default function ConfigurationWorkingSchedules() {
	return (
		<div>
			<div className="flex items-center gap-4 mb-4">
				<button className="bg-[#7C5A9B] text-white px-4 py-2 rounded">New</button>
				<h1 className="text-xl font-semibold text-[#232734]">Working Schedules <span className="text-gray-400">⚙️</span></h1>
				<div className="flex-1 flex justify-center">
					<input className="w-1/2 border rounded px-3 py-2" placeholder="Search..." />
				</div>
			</div>

			<div className="bg-white rounded shadow p-4">
				<table className="w-full">
					<thead className="text-sm text-gray-600 border-b">
						<tr>
							<th className="py-3 pl-3 text-left">Working Time</th>
							<th className="py-3 text-left">Work Time ...</th>
							<th className="py-3 text-left">Schedule Type</th>
						</tr>
					</thead>
					<tbody>
						{rows.map(r => (
							<tr key={r.id} className="odd:bg-white even:bg-gray-50">
								<td className="py-4 pl-3">{r.name}</td>
								<td className="py-4">{r.value}</td>
								<td className="py-4">{r.type}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
