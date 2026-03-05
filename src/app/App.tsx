import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import EmployeeNew from "./pages/employees/EmployeeNew";
import Payroll from "./pages/Payroll";
import Leave from "./pages/Leave";
import Recruitment from "./pages/Recruitment";
import Settings from "./pages/Settings";
import LearningCertifications from "./pages/learning/Certifications";
import TrainingAttendances from "./pages/learning/TrainingAttendances";
import SkillsInventory from "./pages/reporting/SkillsInventory";
import ReportingCertifications from "./pages/reporting/Certifications";
import DepartmentList from "./pages/departments/DepartmentList";
import ConfigurationSettings from "./pages/configuration/SettingsConfig";
import ConfigurationOnboarding from "./pages/configuration/OnboardingOffboarding";
import ConfigurationWorkLocations from "./pages/configuration/WorkLocationsConfig";
import ConfigurationWorkingSchedules from "./pages/configuration/WorkingSchedulesConfig";
import ConfigurationDepartureReasons from "./pages/configuration/DepartureReasonsConfig";
import ConfigurationSkillTypes from "./pages/configuration/SkillTypesConfig";
import ConfigurationJobPositions from "./pages/configuration/JobPositionsConfig";
import ConfigurationContractTemplates from "./pages/configuration/ContractTemplatesConfig";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/employees/new" element={<EmployeeNew />} />
        <Route path="/departments" element={<DepartmentList />} />
        <Route path="/payroll" element={<Payroll />} />
        <Route path="/leave" element={<Leave />} />
        <Route path="/recruitment" element={<Recruitment />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/learning/certifications" element={<LearningCertifications />} />
        <Route path="/learning/training-attendances" element={<TrainingAttendances />} />
        <Route path="/reporting/skills-inventory" element={<SkillsInventory />} />
        <Route path="/reporting/certifications" element={<ReportingCertifications />} />
        <Route path="/configuration">
          <Route path="settings" element={<ConfigurationSettings />} />
          <Route path="onboarding" element={<ConfigurationOnboarding />} />
          <Route path="work-locations" element={<ConfigurationWorkLocations />} />
          <Route path="working-schedules" element={<ConfigurationWorkingSchedules />} />
          <Route path="departure-reasons" element={<ConfigurationDepartureReasons />} />
          <Route path="skill-types" element={<ConfigurationSkillTypes />} />
          <Route path="job-positions" element={<ConfigurationJobPositions />} />
          <Route path="contract-templates" element={<ConfigurationContractTemplates />} />
        </Route>
      </Routes>
    </Layout>
  );
}