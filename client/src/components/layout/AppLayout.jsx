import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import PageContainer from "./PageContainer.jsx";

export default function AppLayout() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-100 text-slate-900">
      <Sidebar />
      <div className="min-h-screen md:pl-20">
        <PageContainer>
          <Outlet />
        </PageContainer>
      </div>
    </div>
  );
}
