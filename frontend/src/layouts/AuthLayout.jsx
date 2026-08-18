import { Outlet } from "react-router-dom";
import Logo from "../components/Logo";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-az-bg flex flex-col">
      <div className="bg-az-navy py-4 flex justify-center">
        <Logo />
      </div>
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-sm">
          <Outlet />
        </div>
      </div>
      <footer className="text-center text-xs text-gray-400 py-4">
        Warehouse Store Management System — demo build
      </footer>
    </div>
  );
}
