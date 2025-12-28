import { Search, Bell, User } from 'lucide-react';

const Navbar = () => {
    return (
        <header className="nav-header flex items-center justify-between px-8 sticky top-4 z-40">
            <div className="flex items-center gap-4 text-sm">
                <span className="text-slate-400">Pages /</span>
                <span className="text-white font-medium">Dashboard</span>
            </div>

            <div className="flex items-center gap-6">
                <div className="relative">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none w-64"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <button className="p-2 hover:bg-white/10 rounded-xl relative">
                        <Bell size={20} className="text-slate-400" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#11141d]"></span>
                    </button>

                    <div className="flex items-center gap-3 pl-2">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center border border-white/10">
                            <User size={20} />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
