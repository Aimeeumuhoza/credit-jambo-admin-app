import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import Dashboard from "../pages/Dashbord";
import Account from "../pages/Account";
import AllUsers from "../pages/AllUsers";
import AllDeposits from "../pages/AllDeposits";
import AllLoans from "../pages/AllLoans";
import CheckRole from "./ProtectedRoute";

const DashboardRoutes = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Dashboard Layout */}
      <div className="flex flex-col w-full">
        <TopBar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

        <main className="p-6">
          <Routes>
            <Route path="/" element={
              <CheckRole requiredRole="ADMIN">
                <Dashboard />
              </CheckRole>
            } />
            <Route path="Allcustomers" element={
              <CheckRole requiredRole="ADMIN">
                <AllUsers />
              </CheckRole>
            } />
            <Route path="deposits" element={
              <CheckRole requiredRole="ADMIN">
                <AllDeposits />
              </CheckRole>
            } />
            <Route path="loans" element={
              <CheckRole requiredRole="ADMIN">
                <AllLoans />
              </CheckRole>
            } />
            <Route path="settings" element={
              <CheckRole requiredRole="ADMIN">
                <Account />
              </CheckRole>
            } />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default DashboardRoutes;
