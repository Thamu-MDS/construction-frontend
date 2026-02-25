'use client';
import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, Filter } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.users.getAll().then(setUsers).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="animate-pulse h-64 rounded-lg bg-muted"></div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Users</h1>
          <p className="text-muted-foreground">Manage staff, workers, and team members</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add User
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New User</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <input placeholder="Full Name" className="w-full p-3 border rounded-lg" />
              <input placeholder="Email" className="w-full p-3 border rounded-lg" />
              <input placeholder="Contact" className="w-full p-3 border rounded-lg" />
              <input placeholder="Salary" className="w-full p-3 border rounded-lg" type="number" />
              <select className="w-full p-3 border rounded-lg">
                <option>Role</option>
                <option>ADMIN</option>
                <option>MANAGER</option>
                <option>ACCOUNTANT</option>
                <option>WORKER</option>
              </select>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-lg border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left p-4 font-medium">Name</th>
                <th className="text-left p-4 font-medium">Email</th>
                <th className="text-left p-4 font-medium">Role</th>
                <th className="text-left p-4 font-medium">Project</th>
                <th className="text-right p-4 font-medium">Salary</th>
                <th className="text-center p-4 font-medium">Status</th>
                <th className="w-24 p-4"></th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b hover:bg-accent">
                  <td className="p-4 font-medium">{user.fullName}</td>
                  <td className="p-4">{user.email || '-'}</td>
                  <td>
                    <Badge variant="outline">{user.roleName}</Badge>
                  </td>
                  <td className="p-4">{user.projectName || '-'}</td>
                  <td className="p-4 text-right">₹{user.salary?.toLocaleString() || '-'}</td>
                  <td className="p-4">
                    <Badge variant={user.isActive ? "default" : "secondary"}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
