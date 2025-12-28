import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, PieChart, TrendingUp, Download } from 'lucide-react';
import AnalyticsChart from '../components/AnalyticsChart';
import { useStore } from '../store/useStore';

const ReportsPage = () => {
    const { charts } = useStore();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-3xl font-bold mb-1">Detailed Reports</h2>
                    <p className="text-slate-400">In-depth analysis of your business performance and trends.</p>
                </div>
                <button className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-medium transition-all hover:bg-opacity-90 flex items-center gap-2">
                    <Download size={18} />
                    Export CSV
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass p-6 min-h-[400px]">
                    <AnalyticsChart
                        title="Sales Over Time"
                        data={charts.revenueHistory}
                        dataKey="value"
                        color="#8b5cf6"
                    />
                </div>
                <div className="glass p-6 min-h-[400px]">
                    <AnalyticsChart
                        title="User Engagement"
                        data={charts.userActivity}
                        dataKey="value"
                        color="#10b981"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass p-6 flex flex-col gap-4">
                    <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 w-fit">
                        <BarChart3 size={20} />
                    </div>
                    <h4 className="font-bold">Conversion Rate</h4>
                    <p className="text-3xl font-bold">3.42%</p>
                    <p className="text-emerald-400 text-sm">+1.2% from last month</p>
                </div>
                <div className="glass p-6 flex flex-col gap-4">
                    <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 w-fit">
                        <PieChart size={20} />
                    </div>
                    <h4 className="font-bold">Avg Order Value</h4>
                    <p className="text-3xl font-bold">$124.50</p>
                    <p className="text-emerald-400 text-sm">+5.4% from last month</p>
                </div>
                <div className="glass p-6 flex flex-col gap-4">
                    <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 w-fit">
                        <TrendingUp size={20} />
                    </div>
                    <h4 className="font-bold">Bounce Rate</h4>
                    <p className="text-3xl font-bold">24.1%</p>
                    <p className="text-rose-400 text-sm">-2.3% from last month</p>
                </div>
            </div>
        </motion.div>
    );
};

export default ReportsPage;
