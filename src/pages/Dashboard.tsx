'use client';
import { useEffect, useState } from 'react';
import { LayoutDashboard, Users, Package, CreditCard, AlertTriangle } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    activeUsers: 0,
    lowStockMaterials: 0,
    overduePayments: 0,
    totalPendingAmount: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setStats({
        totalProjects: 12,
        activeUsers: 45,
        lowStockMaterials: 3,
        overduePayments: 8,
        totalPendingAmount: 245000
      });
      setLoading(false);
    }, 1500);
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 rounded-lg animate-pulse w-64"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array(4).fill(0).map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-xl animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">Dashboard Overview</h1>
        <p className="text-xl text-gray-600">Real-time insights for your construction projects</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Projects */}
        <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-full">
            <LayoutDashboard className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Total Projects</p>
            <p className="text-2xl font-semibold">{stats.totalProjects}</p>
          </div>
        </div>

        {/* Active Users */}
        <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4">
          <div className="p-3 bg-green-100 rounded-full">
            <Users className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Active Users</p>
            <p className="text-2xl font-semibold">{stats.activeUsers}</p>
            <span className="text-green-600 text-sm font-medium">+12.5%</span>
          </div>
        </div>

        {/* Low Stock Materials */}
        <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4">
          <div className="p-3 bg-orange-100 rounded-full">
            <Package className="h-6 w-6 text-orange-600" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Low Stock Items</p>
            <p className="text-2xl font-semibold">{stats.lowStockMaterials}</p>
            <span className="bg-orange-200 text-orange-800 px-2 py-1 rounded-full text-xs font-semibold">Critical</span>
          </div>
        </div>

        {/* Overdue Payments */}
        <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4">
          <div className="p-3 bg-red-100 rounded-full">
            <CreditCard className="h-6 w-6 text-red-600" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Overdue Payments</p>
            <p className="text-2xl font-semibold">{stats.overduePayments}</p>
            <span className="bg-red-200 text-red-800 px-2 py-1 rounded-full text-xs font-semibold">
              ₹{(stats.totalPendingAmount / 1000).toFixed(0)}K
            </span>
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Critical Alerts */}
        <div className="lg:col-span-2 bg-white shadow-md rounded-xl border-l-4 border-orange-500 p-4 space-y-4">
          <div className="flex items-center gap-2 text-lg font-semibold text-gray-900">
            <AlertTriangle className="h-5 w-5 text-orange-600" />
            Critical Alerts
          </div>
          <div className="flex items-center p-4 bg-orange-50 rounded-lg border-l-4 border-orange-400">
            <AlertTriangle className="h-5 w-5 text-orange-600 mr-4 flex-shrink-0" />
            <div>
              <p className="font-semibold text-gray-900">Low Stock Warning</p>
              <p className="text-sm text-gray-600">Cement bags (23 remaining) - Order urgently</p>
            </div>
          </div>
          <div className="flex items-center p-4 bg-red-50 rounded-lg border-l-4 border-red-400">
            <AlertTriangle className="h-5 w-5 text-red-600 mr-4 flex-shrink-0" />
            <div>
              <p className="font-semibold text-gray-900">Payment Overdue</p>
              <p className="text-sm text-gray-600">Project Alpha - ₹45,000 overdue for 7 days</p>
            </div>
          </div>
        </div>

        {/* Today's Summary */}
        <div className="bg-white shadow-md rounded-xl p-4">
          <div className="text-lg font-semibold text-gray-900 mb-4">Today's Summary</div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>New Projects</span>
              <span className="font-semibold text-gray-900">2</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Payments Made</span>
              <span className="font-semibold text-green-600">₹1.2L</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Materials Used</span>
              <span className="font-semibold text-gray-900">1.5 tons</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}