import React from "react";
import { Link } from "react-router-dom";

export default function ConfigurationSettings() {
	return (
		<div>
			{/* Header: New + Title + Gear + centered search */}
			<div className="flex items-center gap-4 mb-4">
				<button className="bg-[#7C5A9B] text-white px-4 py-2 rounded">New</button>
				<h1 className="text-xl font-semibold text-[#232734] flex items-center gap-2">
					Settings
					<span className="text-gray-400">⚙️</span>
				</h1>
				<div className="flex-1 flex justify-center">
					<input
						className="w-1/2 border rounded px-3 py-2 focus:outline-none"
						placeholder="Search..."
					/>
				</div>
				{/* right: optional actions */}
			</div>

			{/* Content area: left menu + right content to mirror Odoo settings */}
			<div className="bg-white rounded shadow p-4">
				<div className="grid grid-cols-12 gap-6">
					{/* left navigation */}
					<div className="col-span-3 border-r pr-4">
						<div className="mb-4 text-sm text-gray-600 font-semibold">Settings</div>
						<ul className="space-y-2 text-sm">
							<li className="px-2 py-1 rounded bg-[#f7fafb]">General Settings</li>
							<li className="px-2 py-1 rounded hover:bg-gray-50">Employees</li>
							<li className="px-2 py-1 rounded hover:bg-gray-50">Recruitment</li>
						</ul>
					</div>

					{/* main settings panel */}
					<div className="col-span-9 pl-4">
						<div className="mb-6">
							<div className="text-lg font-semibold">Employees</div>
							<div className="text-sm text-gray-600 mt-2">Presence Display, Company Working Hours, Contract settings...</div>
						</div>

						{/* example setting rows */}
						<div className="space-y-6">
							<div className="bg-gray-50 p-4 rounded">
								<div className="flex justify-between items-center">
									<div>
										<div className="font-semibold">Presence Display</div>
										<div className="text-sm text-gray-500">Based on user status in system</div>
									</div>
									<div>
										<input type="checkbox" className="h-4 w-4" checked readOnly />
									</div>
								</div>
							</div>

							<div className="bg-gray-50 p-4 rounded">
								<div className="font-semibold">Company Working Hours</div>
								<div className="text-sm text-gray-500 mt-2">Default company schedule</div>
								<div className="mt-3">
									<select className="border rounded px-3 py-2">
										<option>Standard 40 hours/week</option>
									</select>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
