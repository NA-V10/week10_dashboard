import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BarChart3, Users, Settings, LogOut, ChevronLeft, ChevronRight, PieChart, Activity } from 'lucide-react';
import { useStore } from '../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = () => {
    const { isSidebarOpen, setSidebarOpen } = useStore();
    const location = useLocation();

    const menuItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
        { icon: <Users size={20} />, label: 'Users', path: '/users' },
        { icon: <PieChart size={20} />, label: 'Reports', path: '/reports' },
        { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
    ];

    return (
        <motion.aside
            initial={false}
            animate={{ width: isSidebarOpen ? '16rem' : '5rem' }}
            className="sidebar h-screen m-0 flex flex-col fixed left-0 top-0 z-50 overflow-hidden"
        >
            <div className="p-6 flex items-center justify-between min-w-[16rem]">
                <AnimatePresence>
                    {isSidebarOpen && (
                        <motion.h1
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent whitespace-nowrap"
                        >
                            Nexus Enterprise
                        </motion.h1>
                    )}
                </AnimatePresence>
                <button
                    onClick={() => setSidebarOpen(!isSidebarOpen)}
                    className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                >
                    {isSidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
                </button>
            </div>

            <nav className="flex-1 px-4 space-y-2">
                {menuItems.map((item, index) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={index}
                            to={item.path}
                            className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all duration-200 no-underline ${isActive
                                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            {item.icon}
                            {isSidebarOpen && <span className="font-medium">{item.label}</span>}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-white/5 space-y-2">
                <div className="flex items-center gap-4 p-3 text-red-400 hover:text-red-300 cursor-pointer">
                    <LogOut size={20} />
                    {isSidebarOpen && <span>Logout</span>}
                </div>
            </div>
        </motion.aside>
    );
};

export default Sidebar;
