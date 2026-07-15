import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Content Area */}
      <div className="ml-72 min-h-screen flex flex-col">

        <Navbar />

        <main className="flex-1 p-8 overflow-y-auto">
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default MainLayout;