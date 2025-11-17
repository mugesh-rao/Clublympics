import { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Calendar,
  Trophy,
  Award,
  Users,
  LogOut,
  Menu,
  X,
  User
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/button';
import { Logo3, AthleteAvatar } from '../../asset';

interface AthleteLayoutProps {
  children: ReactNode;
}

export const AthleteLayout = ({ children }: AthleteLayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/athlete/dashboard' },
    { icon: User, label: 'My Profile', path: '/athlete/profile' },
    { icon: Calendar, label: 'My Events', path: '/athlete/events' },
    { icon: Trophy, label: 'My Results', path: '/athlete/results' },
    { icon: Award, label: 'Certificates', path: '/athlete/certificates' },
    { icon: Users, label: 'My Club', path: '/athlete/club' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    alert('Logged out successfully!');
    navigate('/auth/login');
  };

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#144796] text-white rounded-lg"
      >
        {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-[#144796] text-white transform transition-transform duration-300 ease-in-out z-40 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <img
              src={Logo3}
              alt="Clublympics"
              className="w-10 h-10 rounded-lg"
            />
            <div>
              <h1 className="font-bold text-lg tracking-[-0.32px]">Clublympics</h1>
              <p className="text-xs opacity-60 tracking-[-0.24px]">Athlete Portal</p>
            </div>
          </div>
        </div>

        {/* Athlete Info */}
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <img
              src={AthleteAvatar}
              alt="Rahul Sharma"
              className="w-12 h-12 rounded-full object-cover border-2 border-white/30"
            />
            <div>
              <p className="font-medium text-sm tracking-[-0.24px]">Rahul Sharma</p>
              <p className="text-xs opacity-60 tracking-[-0.24px]">Fitness Warriors</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                navigate(item.path);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive(item.path)
                  ? 'bg-white/10 text-white'
                  : 'text-white/60 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium text-sm tracking-[-0.28px]">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white/60 hover:bg-red-500/10 hover:text-red-300 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium text-sm tracking-[-0.28px]">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="lg:ml-64">
        {/* Top Header */}
        <header className="bg-white border-b border-solid border-[#e8e8e8] sticky top-0 z-30">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="lg:hidden w-12"></div>
              <div>
                <h2 className="font-medium text-black text-xl tracking-[-0.32px]">
                  {menuItems.find(item => isActive(item.path))?.label || 'Athlete Dashboard'}
                </h2>
                <p className="font-medium text-black text-sm tracking-[-0.24px] opacity-50">
                  Welcome back, Rahul!
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button
                onClick={() => navigate('/')}
                variant="outline"
                className="rounded-[20px] border-[#e8e8e8] hidden md:flex"
              >
                Back to Home
              </Button>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="rounded-[20px] border-[#e8e8e8]"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
        />
      )}
    </div>
  );
};
