import React from "react";

export default function ConfigurationContractTemplates() {
	return (
		<div>
			<div className="flex items-center gap-4 mb-4">
				<button className="bg-[#7C5A9B] text-white px-4 py-2 rounded">New</button>
				<h1 className="text-xl font-semibold text-[#232734]">
					Contract Templates{" "}
					<span className="text-gray-400">⚙️</span>
				</h1>
				<div className="flex-1 flex justify-center">
					<input className="w-1/2 border rounded px-3 py-2" placeholder="Search..." />
				</div>
			</div>

			<div className="bg-white rounded shadow p-4">
				<table className="w-full">
					<thead className="text-sm text-gray-600 border-b">
						<tr>
							<th className="py-3 pl-3">Name</th>
							<th className="py-3">Job</th>
							<th className="py-3">Department</th>
							<th className="py-3">Wage</th>
							<th className="py-3">Contract Type</th>
							<th className="py-3">Salary Structure Type</th>
							<th className="py-3">Working Hours</th>
						</tr>
					</thead>
					<tbody>
						{/* Empty state */}
						<tr>
							<td colSpan={7} className="py-20 text-center text-gray-500">
								<div className="text-lg font-semibold">No Template found</div>
								<div className="text-teal-600 mt-2 cursor-pointer">Let's create one</div>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
		</div>
	);
}
