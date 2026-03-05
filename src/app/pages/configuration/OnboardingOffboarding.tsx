import React from "react";

export default function ConfigurationOnboarding() {
	return (
		<div>
			<div className="flex items-center gap-4 mb-4">
				<button className="bg-[#7C5A9B] text-white px-4 py-2 rounded">New</button>
				<h1 className="text-xl font-semibold text-[#232734]">
					Onboarding / Offboarding{" "}
					<span className="text-gray-400">⚙️</span>
				</h1>
				<div className="flex-1 flex justify-center">
					<input className="w-1/2 border rounded px-3 py-2" placeholder="Search..." />
				</div>
			</div>

			<div className="bg-white rounded shadow p-4">
				{/* table header */}
				<div className="flex items-center border-b pb-3">
					<div className="w-8"></div>
					<div className="flex-1 font-semibold">Name</div>
					<div className="w-48 text-right text-sm text-gray-500">Steps Count</div>
				</div>

				{/* sample rows */}
				<div className="divide-y">
					<div className="flex items-center py-3">
						<div className="w-8 text-center">☐</div>
						<div className="flex-1">Offboarding</div>
						<div className="w-48 text-right text-gray-500">2</div>
					</div>
					<div className="flex items-center py-3">
						<div className="w-8 text-center">☐</div>
						<div className="flex-1">Onboarding</div>
						<div className="w-48 text-right text-gray-500">3</div>
					</div>
				</div>
			</div>
		</div>
	);
}
