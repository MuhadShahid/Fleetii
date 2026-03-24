import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts'
import { Filter, Download, Zap, Clock, Wrench } from 'lucide-react'

import { useUIStore } from '@/stores/uiStore'
import { StatCard } from '@/components/shared/StatCard'

const efficiencyData = [
  { month: 'Jan', mpg: 6.8, idle: 12 },
  { month: 'Feb', mpg: 6.9, idle: 11 },
  { month: 'Mar', mpg: 7.0, idle: 10 },
  { month: 'Apr', mpg: 7.2, idle: 8 },
  { month: 'May', mpg: 7.1, idle: 9 },
  { month: 'Jun', mpg: 7.3, idle: 7 },
  { month: 'Jul', mpg: 7.4, idle: 6 },
]

export default function FleetEfficiencyPage() {
  const { darkMode } = useUIStore()

  return (
    <div className="flex-1 overflow-auto bg-gray-50/50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
              Fleet Efficiency
            </h1>
            <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
              Monitor fuel economy, idle times, and overall vehicle performance.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors">
              <Filter className="h-4 w-4" />
              Filter
            </button>
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-gray-900 dark:bg-zinc-50 dark:text-zinc-900 rounded-lg hover:bg-gray-800 dark:hover:bg-zinc-200 transition-colors">
              <Download className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <StatCard
            title="Average MPG"
            value="7.4"
            trend="up"
            change="+4.2%"
            subvalue="vs last month"
          />
          <StatCard
            title="Avg Idle Time"
            value="6%"
            trend="down"
            change="-2.1%"
            subvalue="vs last month"
          />
          <StatCard
            title="Maintenance Rate"
            value="1.2%"
            trend="down"
            change="-0.3%"
            subvalue="vs last month"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">Fuel Efficiency (MPG)</h3>
                <p className="text-sm text-gray-500 dark:text-zinc-400">7-month fleet average</p>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={efficiencyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="mpgGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={darkMode ? '#C8F400' : '#2D6A4F'} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={darkMode ? '#C8F400' : '#2D6A4F'} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? '#27272a' : '#e5e7eb'} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: darkMode ? '#a1a1aa' : '#6b7280' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: darkMode ? '#a1a1aa' : '#6b7280' }} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: darkMode ? '#18181b' : '#ffffff',
                      borderColor: darkMode ? '#27272a' : '#e5e7eb',
                      borderRadius: '8px',
                      color: darkMode ? '#ffffff' : '#000000'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="mpg"
                    stroke={darkMode ? '#C8F400' : '#2D6A4F'}
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#mpgGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">Idle Time Percentage</h3>
                <p className="text-sm text-gray-500 dark:text-zinc-400">Monthly breakdown</p>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={efficiencyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? '#27272a' : '#e5e7eb'} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: darkMode ? '#a1a1aa' : '#6b7280' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: darkMode ? '#a1a1aa' : '#6b7280' }} />
                  <RechartsTooltip
                    cursor={{ fill: darkMode ? '#27272a' : '#f3f4f6' }}
                    contentStyle={{
                      backgroundColor: darkMode ? '#18181b' : '#ffffff',
                      borderColor: darkMode ? '#27272a' : '#e5e7eb',
                      borderRadius: '8px',
                      color: darkMode ? '#ffffff' : '#000000'
                    }}
                  />
                  <Bar
                    dataKey="idle"
                    fill={darkMode ? '#818cf8' : '#4f46e5'}
                    radius={[4, 4, 0, 0]}
                    maxBarSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
