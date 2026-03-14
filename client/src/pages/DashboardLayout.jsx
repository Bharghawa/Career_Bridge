import { Outlet } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import FloatingOrbs from '../components/common/FloatingOrbs';

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-gray-950 relative">
      <FloatingOrbs />
      <Sidebar />
      <main className="ml-64 p-6 relative z-10 min-h-screen">
        <Outlet />
      </main>
    </div>
  );
}
