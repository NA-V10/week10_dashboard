import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
    title: string;
    value: string | number;
    trend: number;
    icon: React.ReactNode;
    color: 'blue' | 'purple' | 'emerald' | 'amber';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, trend, icon, color }) => {
    const isPositive = trend >= 0;
    const colorClass = `bg-${color}-card`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4, borderColor: 'rgba(59, 130, 246, 0.5)' }}
            className="glass p-6 transition-all shadow-xl hover:shadow-blue-900/10 flex flex-col gap-4"
        >
            <div className="flex items-center justify-between">
                <div className={`p-3 rounded-xl ${colorClass} flex items-center justify-center`}>
                    {icon}
                </div>
                <div className={`flex items-center gap-1 text-sm ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                    <span>{isPositive ? '+' : ''}{trend}%</span>
                </div>
            </div>
            <div>
                <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
                <h3 className="text-2xl font-bold">{value}</h3>
            </div>
        </motion.div>
    );
};

export default StatCard;
