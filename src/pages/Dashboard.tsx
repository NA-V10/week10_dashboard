import { DollarSign, Users, ShoppingCart, Activity } from 'lucide-react';
import { useStore } from '../store/useStore';
import StatCard from '../components/StatCard';
import AnalyticsChart from '../components/AnalyticsChart';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const { stats, charts } = useStore();

    return (
        <>
            <div className="flex items-center justify-between mb-8">
                <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                >
                    <h2 className="text-3xl font-bold mb-1">Nexus Analytics</h2>
                    <p className="text-slate-400">Welcome back! Real-time analytics are active.</p>
                </motion.div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-medium transition-all hover:bg-opacity-90 shadow-lg shadow-blue-500/20"
                >
                    Download Report
                </motion.button>
            </div>

            <div className="grid grid-cols-4 gap-6 mb-8">
                <StatCard
                    title="Total Revenue"
                    value={`$${stats.revenue.toLocaleString()}`}
                    trend={12.5}
                    icon={<DollarSign size={20} />}
                    color="blue"
                />
                <StatCard
                    title="Active Users"
                    value={stats.users.toLocaleString()}
                    trend={8.2}
                    icon={<Users size={20} />}
                    color="purple"
                />
                <StatCard
                    title="Total Sales"
                    value={stats.sales.toLocaleString()}
                    trend={-3.1}
                    icon={<ShoppingCart size={20} />}
                    color="emerald"
                />
                <StatCard
                    title="Avg Performance"
                    value={`${stats.performance}%`}
                    trend={4.4}
                    icon={<Activity size={20} />}
                    color="amber"
                />
            </div>

            <div className="grid grid-cols-3 gap-6">
                <div className="lg:col-span-2 glass p-6 min-h-[400px]">
                    <AnalyticsChart
                        title="Revenue Growth"
                        data={charts.revenueHistory}
                        dataKey="value"
                        color="#3b82f6"
                    />
                </div>
                <div className="glass p-6 min-h-[400px]">
                    <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
                    <div className="space-y-6">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex gap-4 items-start">
                                <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                                <div>
                                    <p className="text-sm font-medium">New subscription added</p>
                                    <p className="text-xs text-slate-500">{i * 2} minutes ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Dashboard;
