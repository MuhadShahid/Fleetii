import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer
} from 'recharts'
import { Calendar, Download, TrendingUp } from 'lucide-react'

import { useUIStore } from '@/stores/uiStore'
import { StatCard } from '@/components/shared/StatCard'

const forecastData = [
  { month: 'Aug', actual: 420000, expected: 415000 },
  { month: 'Sep', actual: 445000, expected: 430000 },
  { month: 'Oct', actual: 460000, expected: 450000 },
  { month: 'Nov', actual: 490000, expected: 475000 },
  { month: 'Dec', actual: 0, expected: 510000 }, // Future
  { month: 'Jan', actual: 0, expected: 535000 }, // Future
  { month: 'Feb', actual: 0, expected: 550000 }, // Future
]

export default function RevenueForecastPage() {
  const { darkMode } = useUIStore()

  return (
    <div className="flex-1 overflow-auto bg-gray-50/50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
              Revenue Forecast
            </h1>
            <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
              90-day predictive modeling based on historical lane volume.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors">
              <Calendar className="h-4 w-4" />
              90 Days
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
            title="Q4 Projected Revenue"
            value="$1.51M"
            trend="up"
            change="+12%"
            subvalue="vs Q3"
          />
        </div>

        {/* Charts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">Actual vs Forecasted Revenue</h3>
              <p className="text-sm text-gray-500 dark:text-zinc-400">Solid line: Actual · Dashed line: Forecast</p>
            </div>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecastData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? '#27272a' : '#e5e7eb'} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: darkMode ? '#a1a1aa' : '#6b7280' }} dy={10} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: darkMode ? '#a1a1aa' : '#6b7280' }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <RechartsTooltip
                  formatter={(value: any) => [`$${Number(value).toLocaleString()}`, '']}
                  labelStyle={{ color: darkMode ? '#a1a1aa' : '#6b7280', marginBottom: 4 }}
                  contentStyle={{
                    backgroundColor: darkMode ? '#18181b' : '#ffffff',
                    borderColor: darkMode ? '#27272a' : '#e5e7eb',
                    borderRadius: '8px',
                    color: darkMode ? '#ffffff' : '#000000'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="actual"
                  name="Actual Revenue"
                  stroke={darkMode ? '#fff' : '#000'}
                  strokeWidth={2}
                  dot={{ r: 4, fill: darkMode ? '#fff' : '#000' }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="expected"
                  name="Expected Forecast"
                  stroke={darkMode ? '#C8F400' : '#2D6A4F'}
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </div>
    </div>
  )
}
