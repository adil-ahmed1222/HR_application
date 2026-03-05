import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Topbar() {
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);

  return (
    // full-width dark background
    <header className="topbar bg-[#232734]">
      {/* centered container matching Layout max-width */}
      <div className="w-full max-w-[1100px] mx-auto px-6 py-3 flex items-center justify-between gap-4">
        <nav className="flex items-center gap-6">
          {/* Logo before menu */}
          <img
            src="/image.png"
            alt="Company Logo"
            className="mr-2 rounded-md"
            style={{
              width: "48px",
              height: "48px",
              objectFit: "contain",
            }}
          />
          <Link to="/employees" className="text-white font-medium hover:underline">
            Employees
          </Link>
          <Link to="/departments" className="text-white font-medium hover:underline">
            Departments
          </Link>

          {/* Learning Dropdown */}
          <div className="relative">
            <button
              className={`text-white font-medium px-2 py-1 rounded hover:bg-[#232734] ${dropdownOpen === "learning" ? "border border-white" : ""}`}
              onClick={() => setDropdownOpen(dropdownOpen === "learning" ? null : "learning")}
            >
              Learning
            </button>
            {dropdownOpen === "learning" && (
              <div className="absolute left-0 mt-2 w-56 bg-white rounded shadow-lg z-10 text-sm">
                <div className="px-4 py-2 text-xs text-gray-500">Learning</div>
                <Link to="/learning/certifications" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Certifications
                </Link>
                <Link to="/learning/training-attendances" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Training Attendances
                </Link>
              </div>
            )}
          </div>

          {/* Reporting Dropdown */}
          <div className="relative">
            <button
              className={`text-white font-medium px-2 py-1 rounded hover:bg-[#232734] ${dropdownOpen === "reporting" ? "border border-white" : ""}`}
              onClick={() => setDropdownOpen(dropdownOpen === "reporting" ? null : "reporting")}
            >
              Reporting
            </button>
            {dropdownOpen === "reporting" && (
              <div className="absolute left-0 mt-2 w-56 bg-white rounded shadow-lg z-10 text-sm">
                <div className="px-4 py-2 text-xs text-gray-500">Skills</div>
                <Link to="/reporting/skills-inventory" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Skills Inventory
                </Link>
                <Link to="/reporting/certifications" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Certifications
                </Link>
              </div>
            )}
          </div>

          {/* Configuration Dropdown - use Links so routes load */}
          <div className="relative">
            <button
              className="bg-white text-[#232734] font-medium px-4 py-2 rounded border border-gray-300 shadow-sm hover:bg-gray-100"
              onClick={() => setDropdownOpen(dropdownOpen === "configuration" ? null : "configuration")}
            >
              Configuration
            </button>

            {dropdownOpen === "configuration" && (
              <div className="absolute left-0 mt-2 w-64 bg-white rounded shadow-lg z-10 text-sm">
                <div className="px-4 py-2 font-semibold text-gray-700">Settings</div>
                <div className="px-4 py-2 text-xs text-gray-500">Employee</div>

                <Link to="/configuration/settings" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Settings
                </Link>
                <Link to="/configuration/onboarding" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Onboarding / Offboarding
                </Link>
                <Link to="/configuration/work-locations" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Work Locations
                </Link>
                <Link to="/configuration/working-schedules" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Working Schedules
                </Link>
                <Link to="/configuration/departure-reasons" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Departure Reasons
                </Link>
                <Link to="/configuration/skill-types" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Skill Types
                </Link>

                <div className="px-4 py-2 text-xs text-gray-500">Recruitment</div>
                <Link to="/configuration/job-positions" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Job Positions
                </Link>
                <Link to="/configuration/contract-templates" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Contract Templates
                </Link>
              </div>
            )}
          </div>
        </nav>

        <span className="rounded-full bg-gray-600 text-white px-3 py-1 font-semibold">
          AA
        </span>
      </div>
    </header>
  );
}