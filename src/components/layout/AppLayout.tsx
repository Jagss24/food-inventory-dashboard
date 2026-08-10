import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar/Navbar";
import Sidebar from "./Sidebar/Sidebar";

const AppLayout = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        mobileOpen={drawerOpen}
        onMobileClose={() => setDrawerOpen(false)}
      />
      <div className="min-h-screen lg:pl-64">
        <Navbar onMenuClick={() => setDrawerOpen(true)} />
        <main id="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
