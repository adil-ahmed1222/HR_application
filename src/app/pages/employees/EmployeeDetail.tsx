import React, { useState } from "react";
import { NavLink, Outlet, useParams } from "react-router-dom";

const tabs = [
	{ key: "work", name: "Work", path: "work" },
	{ key: "resume", name: "Resume", path: "resume" },
	{ key: "certifications", name: "Certifications", path: "certifications" },
	{ key: "personal", name: "Personal", path: "personal" },
	{ key: "payroll", name: "Payroll", path: "payroll" },
	{ key: "settings", name: "Settings", path: "settings" },
];

type Employee = {
	id?: number;
	name?: string;
	email?: string;
	workPhone?: string;
	workMobile?: string;
	workInfo?: string;
};

type ChatterMessage = {
	id: number;
	date: string;
	user: string;
	avatar: string | React.ReactNode;
	time: string;
	message: React.ReactNode;
};

const chatterMessages: ChatterMessage[] = [
	{
		id: 1,
		date: "12 Oct 2025",
		user: "Adil Ahmed",
		avatar: "A",
		time: "12 Oct, 4:25 pm",
		message: (
			<>
				UTC &rarr;{" "}
				<span className="text-[#007b8f] font-medium">Asia/Calcutta</span>{" "}
				<span className="text-gray-500">(Timezone)</span>
			</>
		),
	},
	{
		id: 2,
		date: "12 Oct 2025",
		user: "OdooBot",
		avatar: (
			<img
				src="/assets/odoo-bot.png"
				alt="OdooBot"
				className="w-6 h-6 rounded-full"
			/>
		),
		time: "12 Oct, 4:25 pm",
		message: (
			<>
				Administrator &rarr;{" "}
				<span className="text-[#007b8f] font-medium">Adil Ahmed</span>{" "}
				<span className="text-gray-500">(Employee Name)</span>
			</>
		),
	},
	{
		id: 3,
		date: "6 Oct 2025",
		user: "OdooBot",
		avatar: (
			<img
				src="/assets/odoo-bot.png"
				alt="OdooBot"
				className="w-6 h-6 rounded-full"
			/>
		),
		time: "6 Oct, 10:50 am",
		message: (
			<span>
				<span className="font-semibold text-[#232734]">Congratulations!</span>{" "}
				May I recommend you to setup an{" "}
				<a href="#" className="underline text-[#007b8f]">
					onboarding plan?
				</a>
			</span>
		),
	},
	{
		id: 4,
		date: "6 Oct 2025",
		user: "OdooBot",
		avatar: (
			<img
				src="/assets/odoo-bot.png"
				alt="OdooBot"
				className="w-6 h-6 rounded-full"
			/>
		),
		time: "6 Oct, 10:50 am",
		message: <>Employee created</>,
	},
];

function renderChatter(messages: ChatterMessage[]) {
	let lastDate = "";
	return messages.map((msg) => {
		const showDate = msg.date !== lastDate;
		lastDate = msg.date;
		return (
			<React.Fragment key={msg.id}>
				{showDate && (
					<div className="flex items-center my-4">
						<div className="flex-1 border-t border-gray-200" />
						<span className="mx-3 text-gray-500 text-sm font-medium">
							{msg.date}
						</span>
						<div className="flex-1 border-t border-gray-200" />
					</div>
				)}
				<div className="mb-4">
					<div className="flex items-start gap-3">
						{typeof msg.avatar === "string" ? (
							<div className="w-8 h-8 rounded bg-[#43b02a] flex items-center justify-center text-white font-semibold text-lg">
								{msg.avatar}
							</div>
						) : (
							<div className="w-8 h-8">{msg.avatar}</div>
						)}
						<div className="flex-1">
							<div className="flex items-baseline gap-3">
								<span className="font-semibold text-[#232734]">{msg.user}</span>
								<span className="text-gray-400 text-xs">{msg.time}</span>
							</div>
							<div className="mt-1 text-[#232734] text-sm">{msg.message}</div>
						</div>
					</div>
				</div>
			</React.Fragment>
		);
	});
}

export default function EmployeeDetail({
	employee,
	creating = false,
	onCancel,
	onSave,
}: {
	employee?: Employee;
	creating?: boolean;
	onCancel?: () => void;
	onSave?: (emp: Omit<Employee, "id">) => void;
}) {
	const params = useParams();
	const isRouteMode = Boolean(params.id); // true when opened via /employees/:id
	const [activeActivityTab, setActiveActivityTab] = useState<
		"message" | "note" | "activity"
	>("message");

	// Add local tab state for inline (non-route) mode
	const [activeTab, setActiveTab] = useState<string>(tabs[0].key);

	// employee data: prefer prop, else demo (route mode fallback)
	const empFromRoute = params.id
		? {
				id: Number(params.id),
				name: `Employee ${params.id}`,
				email: `employee${params.id}@example.com`,
				workPhone: "Work Phone",
				workMobile: "Work Mobile",
				workInfo: "e.g. Founder, Motorized...",
		  }
		: undefined;

	// use emp for display (may be undefined when creating and no selection)
	const emp = employee ?? empFromRoute;

	// NEW: local state for creation form (used when creating === true)
	const [newEmp, setNewEmp] = useState<Omit<Employee, "id">>({
		name: "",
		email: "",
		workPhone: "",
		workMobile: "",
		workInfo: "",
	});

	function handleNewChange(e: React.ChangeEvent<HTMLInputElement>) {
		setNewEmp({ ...newEmp, [e.target.name]: e.target.value });
	}

	function handleNewSave(e: React.FormEvent) {
		e.preventDefault();
		// call parent onSave (parent assigns id)
		onSave?.(newEmp);
		// clear form and close
		setNewEmp({
			name: "",
			email: "",
			workPhone: "",
			workMobile: "",
			workInfo: "",
		});
	}

	// If not creating and no emp, show placeholder
	if (!creating && !emp) {
		return (
			<div className="max-w-7xl mx-auto mt-8">
				<div className="text-gray-500">No employee selected.</div>
			</div>
		);
	}

	// Inline tab content (simple Odoo-like placeholders)
	function renderTabContent(tabKey: string) {
		switch (tabKey) {
			case "work":
				return (
					<div>
						<div className="font-bold mb-2">CONTRACT OVERVIEW</div>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<div>
								<div className="mb-2 flex">
									<span className="font-semibold w-40">Contract</span>
									<span className="text-gray-400">Not Employed</span>
								</div>
								<div className="mb-2 flex">
									<span className="font-semibold w-40">Wage</span>
									<span>₹ 0.00</span>
								</div>
								<div className="mb-2 flex">
									<span className="font-semibold w-40">Employee Type</span>
									<span>Employee</span>
								</div>
							</div>
							<div>
								<div className="mb-2 font-bold">SCHEDULE</div>
								<div className="mb-2 flex">
									<span className="font-semibold w-40">Working Hours</span>
									<span>Standard 40 hours/week</span>
								</div>
							</div>
						</div>
					</div>
				);
			case "resume":
				return (
					<div>
						<div className="font-bold mb-2">RESUME</div>
						<div className="text-gray-500 mb-4">
							There are no resume lines on this employee.
						</div>
						<button className="bg-gray-100 px-3 py-1 rounded">
							Create Resume Lines
						</button>
					</div>
				);
			case "certifications":
				return (
					<div>
						<div className="font-bold mb-2">CERTIFICATIONS</div>
						<div className="text-gray-500 mb-4">No certifications found.</div>
						<button className="bg-gray-100 px-3 py-1 rounded">
							Add Certification
						</button>
					</div>
				);
			case "personal":
				return (
					<div>
						<div className="font-bold mb-2">PERSONAL INFORMATION</div>
						<div className="text-gray-500">Name: {emp.name}</div>
						<div className="text-gray-500">Email: {emp.email}</div>
					</div>
				);
			case "payroll":
				return (
					<div>
						<div className="font-bold mb-2">PAYROLL</div>
						<div className="text-gray-500">
							Payroll dashboard and actions will appear here.
						</div>
					</div>
				);
			case "settings":
				return (
					<div>
						<div className="font-bold mb-2">SETTINGS</div>
						<div className="text-gray-500">
							Employee settings will appear here.
						</div>
					</div>
				);
			default:
				return null;
		}
	}

	return (
		<div className="max-w-7xl mx-auto mt-8 flex gap-6">
			{/* LEFT: main content */}
			<div className="flex-1">
				{/* Top action row */}
				<div className="flex items-center justify-between mb-4">
					<div className="flex items-center gap-3">
						{/* New button removed as requested */}
						<div className="text-sm text-gray-600">
							Employees{" "}
							<span className="text-gray-400">
								/ {creating ? "New Employee" : emp?.name}
							</span>
						</div>
					</div>
					<div className="flex items-center gap-3">
						<div className="bg-white border px-3 py-2 rounded text-sm">
							06-Oct-2025
						</div>
						<button className="bg-[#7C5A9B] text-white px-3 py-2 rounded">
							+
						</button>
					</div>
				</div>

				{/* Header card OR creation header */}
				{creating ? (
					<form
						onSubmit={handleNewSave}
						className="bg-white rounded shadow p-6 mb-4"
					>
						<div className="grid grid-cols-12 gap-6 items-start">
							{/* avatar placeholder */}
							<div className="col-span-2 flex items-start">
								<div className="w-24 h-24 rounded bg-gray-100 border border-gray-200 flex items-center justify-center">
									{/* camera icon placeholder */}
									<svg
										className="w-10 h-10 text-gray-300"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth="1.5"
											d="M3 7h3l2-2h6l2 2h3v11a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"
										/>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth="1.5"
											d="M8 13a4 4 0 108 0 4 4 0 00-8 0z"
										/>
									</svg>
								</div>
							</div>

							{/* large name input and small fields */}
							<div className="col-span-8">
								<input
									name="name"
									value={newEmp.name}
									onChange={handleNewChange}
									placeholder="Employee's Name"
									className="w-full text-3xl font-light outline-none border-0 border-b-2 border-teal-400 pb-2 placeholder-gray-400"
									required
								/>

								<div className="mt-4 text-gray-600 space-y-3">
									<div className="flex items-center gap-3">
										<span className="text-lg text-[#7C5A9B]">✉️</span>
										<input
											name="email"
											value={newEmp.email}
											onChange={handleNewChange}
											placeholder="e.g. johndoe@example.com"
											className="w-full border-0 outline-none placeholder-gray-400"
											type="email"
										/>
									</div>
									<div className="flex items-center gap-3">
										<span className="text-lg text-gray-400">📞</span>
										<input
											name="workPhone"
											value={newEmp.workPhone}
											onChange={handleNewChange}
											placeholder="Work Phone"
											className="w-full border-0 outline-none placeholder-gray-400"
										/>
									</div>
									<div className="flex items-center gap-3">
										<span className="text-lg text-gray-400">📱</span>
										<input
											name="workMobile"
											value={newEmp.workMobile}
											onChange={handleNewChange}
											placeholder="Work Mobile"
											className="w-full border-0 outline-none placeholder-gray-400"
										/>
									</div>
									<div className="flex items-center gap-3">
										<span className="text-lg text-gray-400">🏷️</span>
										<input
											name="workInfo"
											value={newEmp.workInfo}
											onChange={handleNewChange}
											placeholder="e.g. Founder, Motorized, Building B, …"
											className="w-full border-0 outline-none placeholder-gray-400"
										/>
									</div>
								</div>
							</div>

							{/* actions */}
							<div className="col-span-2 flex flex-col items-end gap-3">
								<div className="flex items-center gap-2">
									<button
										type="submit"
										className="bg-[#7C5A9B] text-white px-3 py-2 rounded"
									>
										Save
									</button>
									<button
										type="button"
										onClick={() => onCancel?.()}
										className="bg-gray-100 px-3 py-2 rounded"
									>
										Cancel
									</button>
								</div>
							</div>
						</div>

						{/* Tabs under header */}
						<div className="mt-6 border-t pt-4">
							<div className="flex gap-2">
								{tabs.map((t) => (
									<button
										key={t.key}
										className="px-3 py-2 text-sm rounded-t bg-[#fafafa] text-gray-700"
									>
										{t.name}
									</button>
								))}
							</div>
						</div>
					</form>
				) : (
					<div className="bg-white rounded shadow p-6 mb-4">
						<div className="grid grid-cols-12 gap-6 items-start">
							<div className="col-span-2">
								<div className="w-24 h-24 rounded bg-[#43b02a] flex items-center justify-center text-white text-3xl font-bold">
									{emp.name?.charAt(0) ?? "A"}
								</div>
							</div>
							<div className="col-span-8">
								<div className="text-2xl font-medium text-[#232734]">
									{emp.name}
								</div>
								<div className="mt-3 text-gray-600 space-y-2">
									<div className="flex items-center gap-2">
										<span>📧</span>
										<span>{emp.email}</span>
									</div>
									<div className="flex items-center gap-2 text-gray-400">
										<span>📞</span>
										<span>{emp.workPhone}</span>
									</div>
									<div className="flex items-center gap-2 text-gray-400">
										<span>📱</span>
										<span>{emp.workMobile}</span>
									</div>
									<div className="text-gray-400">{emp.workInfo}</div>
								</div>
							</div>
							<div className="col-span-2 flex flex-col items-end gap-3">
								<div className="flex items-center gap-2">
									<button className="text-gray-500 hover:text-black">⚙️</button>
								</div>
								<div className="px-3 py-1 rounded-full bg-green-50 text-green-700 text-sm">
									Present
								</div>
							</div>
						</div>

						{/* Tabs */}
						<div className="mt-6 border-t pt-4">
							<div className="flex gap-2">
								{isRouteMode ? (
									tabs.map((t) => (
										<NavLink
											key={t.key}
											to={t.path}
											end
											className={({ isActive }) =>
												`px-3 py-2 text-sm rounded-t ${
													isActive
														? "bg-white border border-b-0 border-gray-200 text-[#7C5A9B]"
														: "bg-[#fafafa] text-gray-700"
												}`
											}
										>
											{t.name}
										</NavLink>
									))
								) : (
									tabs.map((t) => (
										<button
											key={t.key}
											type="button"
											onClick={() => setActiveTab(t.key)}
											className={`px-3 py-2 text-sm rounded-t ${
												activeTab === t.key
													? "bg-white border border-b-0 border-gray-200 text-[#7C5A9B]"
													: "bg-[#fafafa] text-gray-700"
											}`}
										>
											{t.name}
										</button>
									))
								)}
							</div>
						</div>
					</div>
				)}

				{/* Outlet/content */}
				<div className="bg-white rounded shadow p-6 min-h-[320px]">
					{isRouteMode ? <Outlet /> : renderTabContent(activeTab)}
				</div>
			</div>

			{/* RIGHT: chatter panel (unchanged) */}
			<aside className="w-[370px] flex-shrink-0 flex flex-col">
				<div className="flex gap-2 mb-4">
					<button
						className={`px-4 py-2 rounded font-normal border text-sm ${
							activeActivityTab === "message"
								? "bg-[#6f4b61] text-white"
								: "bg-[#F5F6FA] text-[#232734]"
						}`}
						onClick={() => setActiveActivityTab("message")}
					>
						Send message
					</button>
					<button
						className={`px-4 py-2 rounded font-normal border text-sm ${
							activeActivityTab === "note"
								? "bg-[#6f4b61] text-white"
								: "bg-[#F5F6FA] text-[#232734]"
						}`}
						onClick={() => setActiveActivityTab("note")}
					>
						Log note
					</button>
					<button
						className={`px-4 py-2 rounded font-normal border text-sm ${
							activeActivityTab === "activity"
								? "bg-[#6f4b61] text-white"
								: "bg-[#F5F6FA] text-[#232734]"
						}`}
						onClick={() => setActiveActivityTab("activity")}
					>
						Activity
					</button>
				</div>

				<div
					className="flex-1 bg-white rounded shadow p-4 overflow-y-auto"
					style={{ maxHeight: 600 }}
				>
					{renderChatter(chatterMessages)}
				</div>
			</aside>
		</div>
	);
}
