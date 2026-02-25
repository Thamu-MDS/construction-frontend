import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  CreditCard, 
  Building2, 
  Truck, 
  FileText 
} from 'lucide-react';

const menuItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/projects', icon: Building2, label: 'Projects' },
  { path: '/users', icon: Users, label: 'Users' },
  { path: '/materials', icon: Package, label: 'Materials' },
  { path: '/payments', icon: CreditCard, label: 'Payments' },
  { path: '/suppliers', icon: Truck, label: 'Suppliers' },
  { path: '/projectowners', icon: FileText, label: 'Project Owners' },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 bg-white border-r shadow-sm h-screen p-6">
      <div className="mb-12">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          ConstructionCMS
        </h1>
        <p className="text-xs text-gray-500 mt-1">Management System</p>
      </div>
      
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 rounded-lg p-3 transition-all duration-200 ${
                isActive
                  ? 'bg-blue-50 text-blue-700 border-2 border-blue-200 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? 'text-blue-600' : ''}`} />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
