'use client';
import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { Plus, AlertTriangle, Package, Layers, TrendingDown, ExternalLink, Search } from 'lucide-react';

export default function MaterialsPage() {
  const [materials, setMaterials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.materials.getAll()
      .then((data) => {
        setMaterials(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const lowStockItems = materials.filter(m => m.isLowStock);
  const totalValue = materials.reduce((acc, m) => acc + (m.quantity * m.pricePerUnit), 0);

  if (loading) return <div className="animate-pulse h-96 rounded-xl bg-gray-200/50 m-8"></div>;

  return (
    <div className="p-6 lg:p-10 space-y-8 max-w-7xl mx-auto">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">Materials Inventory</h1>
          <p className="text-gray-500 mt-1">Manage your raw materials and monitor stock levels in real-time.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-3 py-1 border rounded text-gray-700 hover:bg-gray-100 transition">Export CSV</button>
          <button className="flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
            <Plus className="h-4 w-4" /> Add Material
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Items */}
        <div className="border-l-4 border-blue-500 shadow-sm rounded-xl p-6 bg-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Items</p>
              <h2 className="text-3xl font-bold mt-1">{materials.length}</h2>
            </div>
            <div className="p-3 bg-blue-100 rounded-full text-blue-600">
              <Layers className="h-6 w-6" />
            </div>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className={`border-l-4 shadow-sm rounded-xl p-6 bg-white ${lowStockItems.length > 0 ? 'border-orange-500' : 'border-green-500'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Low Stock Alerts</p>
              <h2 className="text-3xl font-bold mt-1">{lowStockItems.length}</h2>
            </div>
            <div className={`p-3 rounded-full ${lowStockItems.length > 0 ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
              <TrendingDown className="h-6 w-6" />
            </div>
          </div>
        </div>

        {/* Inventory Value */}
        <div className="border-l-4 border-blue-500 shadow-sm rounded-xl p-6 bg-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Inventory Value</p>
              <h2 className="text-3xl font-bold mt-1">₹{totalValue.toLocaleString()}</h2>
            </div>
            <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
              <Package className="h-6 w-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Inventory List */}
      <div className="bg-white shadow-md rounded-xl overflow-hidden">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Inventory List</h2>
            <p className="text-gray-500 text-sm">A detailed breakdown of all current stock.</p>
          </div>
          <div className="relative w-full sm:w-64 mt-4 sm:mt-0">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input 
              type="search" 
              placeholder="Search materials..." 
              className="w-full bg-gray-50 border border-gray-300 rounded-md pl-9 py-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 border-y">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-500">Material Name</th>
                <th className="text-left p-4 font-semibold text-gray-500">Supplier</th>
                <th className="text-center p-4 font-semibold text-gray-500">Status</th>
                <th className="text-right p-4 font-semibold text-gray-500">Stock Quantity</th>
                <th className="text-right p-4 font-semibold text-gray-500">Value</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {materials.map((material) => (
                <tr key={material.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-medium">{material.name}</td>
                  <td className="p-4 text-gray-500">{material.supplierName || '—'}</td>
                  <td className="p-4 text-center">
                    {material.isLowStock ? (
                      <span className="px-2 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-700">Low Stock</span>
                    ) : (
                      <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">Healthy</span>
                    )}
                  </td>
                  <td className={`p-4 text-right ${material.isLowStock ? 'text-red-600 font-bold' : ''}`}>
                    {material.quantity} {material.unit}
                  </td>
                  <td className="p-4 text-right font-semibold">
                    ₹{(material.quantity * material.pricePerUnit).toLocaleString()}
                  </td>
                  <td className="p-4 text-right">
                    <button className="p-2 rounded hover:bg-gray-100 transition">
                      <ExternalLink className="h-4 w-4 text-gray-600" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50 text-center">
          <button className="text-sm text-gray-500 hover:underline transition">View All {materials.length} Materials</button>
        </div>
      </div>
    </div>
  );
}