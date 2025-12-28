import React from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Palette, Globe } from 'lucide-react';

const SettingsPage = () => {
    const sections = [
        { icon: <User size={20} />, title: 'Profile', description: 'Update your personal information and profile picture.' },
        { icon: <Bell size={20} />, title: 'Notifications', description: 'Configure how you receive alerts and updates.' },
        { icon: <Shield size={20} />, title: 'Security', description: 'Manage your password and account security settings.' },
        { icon: <Palette size={20} />, title: 'Appearance', description: 'Customize the dashboard theme and layout.' },
        { icon: <Globe size={20} />, title: 'Region & Language', description: 'Set your preferred language and time zone.' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="mb-8">
                <h2 className="text-3xl font-bold mb-1">Settings</h2>
                <p className="text-slate-400">Manage your account settings and preferences.</p>
            </div>

            <div className="grid grid-cols-1 gap-6 max-w-4xl">
                {sections.map((section, index) => (
                    <div key={index} className="glass p-6 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors group">
                        <div className="flex items-center gap-6">
                            <div className="p-3 rounded-xl bg-white/5 text-slate-400 group-hover:text-blue-400 group-hover:bg-blue-500/10 border border-white/10 group-hover:border-blue-500/20 transition-all">
                                {section.icon}
                            </div>
                            <div>
                                <h4 className="font-bold mb-1">{section.title}</h4>
                                <p className="text-sm text-slate-400">{section.description}</p>
                            </div>
                        </div>
                        <button className="text-slate-400 hover:text-white">
                            Edit
                        </button>
                    </div>
                ))}

                <div className="glass p-8 border-t-4 border-blue-500">
                    <h3 className="text-xl font-bold mb-1">Company Profile</h3>
                    <p className="text-slate-400 mb-6">Nexus Enterprise Ltd.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Company Name</label>
                            <input type="text" defaultValue="Nexus Enterprise Ltd" className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:border-blue-500/50" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Website URL</label>
                            <input type="text" defaultValue="https://nexus-enterprise.co" className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:border-blue-500/50" />
                        </div>
                    </div>

                    <button className="bg-blue-600 text-white px-8 py-2.5 rounded-xl font-medium shadow-lg shadow-blue-500/20">
                        Save Changes
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default SettingsPage;
