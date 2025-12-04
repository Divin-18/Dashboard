import React from 'react';
import { Users, DollarSign, ShoppingBag, Activity } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import { RevenueChart, UserActivityChart } from '../components/Charts';
import RecentActivity from '../components/RecentActivity';

const Dashboard = () => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Welcome back, here's what's happening today.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-blue-500/30">
          Download Report
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Users"
          value="12,345"
          change="+12%"
          trend="up"
          icon={Users}
          colorClass="bg-blue-500"
        />
        <StatsCard
          title="Total Revenue"
          value="$45,231"
          change="+8%"
          trend="up"
          icon={DollarSign}
          colorClass="bg-green-500"
        />
        <StatsCard
          title="New Orders"
          value="573"
          change="-3%"
          trend="down"
          icon={ShoppingBag}
          colorClass="bg-purple-500"
        />
        <StatsCard
          title="Bounce Rate"
          value="24.5%"
          change="+2%"
          trend="down"
          icon={Activity}
          colorClass="bg-orange-500"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Revenue Overview</h3>
          <div className="h-80">
            <RevenueChart />
          </div>
        </div>
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">User Activity</h3>
          <div className="h-80">
            <UserActivityChart />
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <RecentActivity />
    </div>
  );
};

export default Dashboard;
