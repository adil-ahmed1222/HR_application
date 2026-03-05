import React from "react";

const data = [
	{ id: 1, type: "Languages", tags: ["French","Spanish","English","German"], levels: ["A1","A2","B1","B2"] },
	{ id: 2, type: "Soft Skills", tags: ["Communication","Teamwork","Problem-Solving","Time Management"], levels: ["Beginner","Intermediate","Advanced","Expert"] },
];

export default function ConfigurationSkillTypes() {
	return (
		<div>
			<div className="flex items-center gap-4 mb-4">
				<button className="bg-[#7C5A9B] text-white px-4 py-2 rounded">New</button>
				<h1 className="text-xl font-semibold text-[#232734]">Skill Types <span className="text-gray-400">⚙️</span></h1>
				<div className="flex-1 flex justify-center">
					<input className="w-1/2 border rounded px-3 py-2" placeholder="Search..." />
				</div>
			</div>

			<div className="bg-white rounded shadow p-4">
				<div className="flex items-center border-b pb-2 text-sm text-gray-600">
					<div className="w-8"></div>
					<div className="w-48 font-semibold">Skill Types</div>
					<div className="flex-1 font-semibold">Skills</div>
					<div className="w-48 font-semibold text-right">Levels</div>
				</div>

				<div className="divide-y">
					{data.map(row => (
						<div key={row.id} className="flex items-center py-3">
							<div className="w-8 text-center">☐</div>
							<div className="w-48">{row.type}</div>
							<div className="flex-1 flex gap-2 flex-wrap">
								{row.tags.map((t) => <span key={t} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">{t}</span>)}
							</div>
							<div className="w-48 text-right">
								{row.levels.map(l => <span key={l} className="inline-block bg-gray-100 px-2 py-1 rounded ml-2 text-sm">{l}</span>)}
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
