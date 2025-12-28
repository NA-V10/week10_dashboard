import React from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MoreHorizontal, UserPlus } from 'lucide-react';

const UsersPage = () => {
    const users = [
        { id: 1, name: 'Bhuvan', email: 'bhuvan@example.com', role: 'Admin', status: 'Active' },
        { id: 2, name: 'Alice Johnson', email: 'alice@example.com', role: 'Editor', status: 'Active' },
        { id: 3, name: 'Bob Smith', email: 'bob@example.com', role: 'Viewer', status: 'Inactive' },
        { id: 4, name: 'Charlie Brown', email: 'charlie@example.com', role: 'Editor', status: 'Active' },
        { id: 5, name: 'Diana Prince', email: 'diana@example.com', role: 'Admin', status: 'Active' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-3xl font-bold mb-1">User Management</h2>
                    <p className="text-slate-400">Manage your team members and their account permissions.</p>
                </div>
                <button className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-medium transition-all hover:bg-opacity-90 flex items-center gap-2">
                    <UserPlus size={18} />
                    Add User
                </button>
            </div>

            <div className="glass p-6">
                <div className="flex items-center justify-between mb-6">
                    <div className="relative">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Filter users..."
                            className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none w-80"
                        />
                    </div>
                    <button className="bg-white/5 border border-white/10 p-2 rounded-xl text-slate-400 hover:text-white">
                        <Filter size={20} />
                    </button>
                </div>

                <div className="w-full overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5 text-slate-500 text-sm">
                                <th className="pb-4 font-medium">Name</th>
                                <th className="pb-4 font-medium">Email</th>
                                <th className="pb-4 font-medium">Role</th>
                                <th className="pb-4 font-medium">Status</th>
                                <th className="pb-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {users.map((user) => (
                                <tr key={user.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                                    <td className="py-4 font-medium">{user.name}</td>
                                    <td className="py-4 text-slate-400">{user.email}</td>
                                    <td className="py-4">
                                        <span className="px-2 py-1 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="py-4">
                                        <span className={`flex items-center gap-2 ${user.status === 'Active' ? 'text-emerald-400' : 'text-slate-500'}`}>
                                            <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-emerald-400' : 'bg-slate-500'}`}></div>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="py-4 text-right">
                                        <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 ml-auto">
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </motion.div>
    );
};

export default UsersPage;
