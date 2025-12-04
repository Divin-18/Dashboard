import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { cn } from '../lib/utils';

const StatsCard = ({ title, value, change, trend, icon: Icon, colorClass }) => {
  return (
    <div className="glass-card p-6 transition-transform hover:scale-[1.02] duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <h3 className="text-2xl font-bold mt-1 text-gray-900 dark:text-white">{value}</h3>
        </div>
        <div className={cn("p-3 rounded-xl", colorClass)}>
          <Icon size={24} className="text-white" />
        </div>
      </div>
      <div className="mt-4 flex items-center text-sm">
        <span className={cn("flex items-center font-medium", trend === 'up' ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400")}>
          {trend === 'up' ? <ArrowUp size={16} className="mr-1" /> : <ArrowDown size={16} className="mr-1" />}
          {change}
        </span>
        <span className="text-gray-500 dark:text-gray-400 ml-2">vs last month</span>
      </div>
    </div>
  );
};

export default StatsCard;
