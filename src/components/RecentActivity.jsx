import React from 'react';
import { motion } from 'framer-motion';

const RecentActivity = () => {
  const activities = [
    { id: 1, user: 'Alice Smith', action: 'placed an order', time: '2 mins ago', amount: '$120.00', status: 'Completed' },
    { id: 2, user: 'Bob Jones', action: 'registered', time: '15 mins ago', amount: '-', status: 'New' },
    { id: 3, user: 'Charlie Brown', action: 'placed an order', time: '1 hour ago', amount: '$85.50', status: 'Pending' },
    { id: 4, user: 'David Wilson', action: 'requested refund', time: '3 hours ago', amount: '$45.00', status: 'Processing' },
    { id: 5, user: 'Eva Green', action: 'placed an order', time: '5 hours ago', amount: '$210.25', status: 'Completed' },
  ];

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Recent Activity</h3>
      <motion.div 
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1
            }
          }
        }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="space-y-4"
      >
        {activities.map((activity) => (
          <motion.div 
            variants={{
              hidden: { opacity: 0, x: -20 },
              show: { opacity: 1, x: 0 }
            }}
            key={activity.id} 
            className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center text-sm font-bold text-gray-600 dark:text-gray-300">
                {activity.user.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {activity.user} <span className="text-gray-500 dark:text-gray-400 font-normal">{activity.action}</span>
                </p>
                <p className="text-xs text-gray-400">{activity.time}</p>
              </div>
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-gray-900 dark:text-white">{activity.amount}</p>
              <span className={`text-xs px-2 py-1 rounded-full inline-block mt-1 ${
                activity.status === 'Completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                activity.status === 'Pending' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                activity.status === 'Processing' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
              }`}>
                {activity.status}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default RecentActivity;
