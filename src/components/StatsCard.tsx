import { ArrowUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  trend?: 'up' | 'down';
  icon?: React.ReactNode;
  badge?: string;
}

export default function StatsCard({ 
  title, 
  value, 
  change, 
  trend = 'up', 
  icon, 
  badge 
}: StatsCardProps) {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer border-0 bg-gradient-to-br hover:from-blue-50 hover:to-indigo-50">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
        {change !== undefined && (
          <p className="text-xs text-gray-500 mb-2">
            {trend === 'up' ? '+' : ''}{change.toFixed(1)}% 
            <ArrowUp className={`h-3 w-3 ml-1 inline ${trend === 'up' ? 'text-green-600' : 'text-red-600 rotate-180'}`} />
          </p>
        )}
        {badge && (
          <Badge variant="secondary" className="text-xs px-3 py-1">
            {badge}
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}
