import React from "react";

const rows = [
	{ id: 1, name: "Home", icons: ["🏠","🏢","📍"] },
	{ id: 2, name: "Office", icons: ["🏠","🏢","📍"] },
	{ id: 3, name: "Other", icons: ["🏠","🏢","📍"] },
];

export default function ConfigurationWorkLocations() {
	return (
		<div>
			<div className="flex items-center gap-4 mb-4">
				<button className="bg-[#7C5A9B] text-white px-4 py-2 rounded">New</button>
				<h1 className="text-xl font-semibold text-[#232734]">Work Locations <span className="text-gray-400">⚙️</span></h1>
				<div className="flex-1 flex justify-center">
					<input className="w-1/2 border rounded px-3 py-2" placeholder="Search..." />
				</div>
			</div>

			<div className="bg-white rounded shadow p-4">
				<div className="flex items-center border-b pb-2 text-sm text-gray-600">
					<div className="w-8"></div>
					<div className="flex-1 font-semibold">Work Location</div>
					<div className="w-48 text-center font-semibold">Cover Image</div>
				</div>

				<div className="divide-y">
					{rows.map(r => (
						<div key={r.id} className="flex items-center py-4">
							<div className="w-8 text-center">☐</div>
							<div className="flex-1">{r.name}</div>
							<div className="w-48 flex justify-center gap-2">
								{r.icons.map((ic, i) => <span key={i} className="text-lg">{ic}</span>)}
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
