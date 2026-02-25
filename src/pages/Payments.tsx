'use client';
import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, AlertOctagon } from 'lucide-react';

export default function PaymentsPage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [overdue, setOverdue] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.payments.getAll(),
      api.payments.getOverdue()
    ]).then(([all, overduePayments]) => {
      setPayments(all);
      setOverdue(overduePayments);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="animate-pulse h-64 rounded-lg bg-muted"></div>;

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {overdue.length > 0 && (
          <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
            <div className="flex items-center mb-4">
              <AlertOctagon className="h-6 w-6 text-red-600 mr-3" />
              <h3 className="text-xl font-bold text-red-900">Overdue Payments</h3>
            </div>
            <div className="space-y-3">
              {overdue.slice(0, 3).map((payment: any) => (
                <div key={payment.id} className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                  <div>
                    <p className="font-medium">{payment.projectName}</p>
                    <p className="text-sm text-muted-foreground">{payment.dueDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-red-600">₹{payment.amount.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="rounded-lg border bg-card shadow-sm overflow-hidden">
        <div className="p-6 border-b bg-muted/50">
          <h3 className="text-xl font-semibold">All Payments ({payments.length})</h3>
        </div>
        {/* Payments table */}
      </div>
    </div>
  );
}
