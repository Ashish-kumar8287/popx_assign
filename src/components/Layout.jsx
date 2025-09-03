import { Outlet } from "react-router-dom";
import Fotter from "../common/Fotter";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">

      {/* Page-specific content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Common Footer */}
      <Fotter />
    </div>
  );
};

export default Layout;
