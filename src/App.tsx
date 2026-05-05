import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import ReportsPage from "./financial-reports/ReportsPage";
import TransactionsPage from "./transactions/TransactionsPage";
import BudgetsPage from "./budgets/BudgetsPage";
import AccountSettingsPage from "./account-settings/AccountSettingsPage";

const App: React.FC = () => {
  const [activeNav, setActiveNav] = useState<string>("dashboard");

  const renderPage = () => {
    switch (activeNav) {
      case "dashboard":
        return <Dashboard />;
      case "settings":
        return <AccountSettingsPage />;
      case "budgets":
        return <BudgetsPage />;
      case "transactions":
        return <TransactionsPage />;
      case "reports":
        return <ReportsPage />;
      default:
        return (
          <div className="flex items-center justify-center h-96 text-gray-400 text-sm font-medium capitalize">
            {activeNav} page — coming soon
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <Sidebar activeNav={activeNav} onNavChange={setActiveNav} />
      <div className="flex flex-col flex-1 ml-52">
        <Header userName="Alex Thompson" userRole="Premium Account" />
        <div className="mt-14">{renderPage()}</div>
      </div>
    </div>
  );
};

export default App;