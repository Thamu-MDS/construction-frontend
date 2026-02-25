'use client';
import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { Button } from '@/components/ui/button';

export default function ProjectOwnersPage() {
  const [owners, setOwners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.projectOwners.getAll().then(setOwners).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="animate-pulse h-64 rounded-lg bg-muted"></div>;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Project Owners</h1>
        <p className="text-muted-foreground">Manage project owners and clients</p>
      </div>
      
      <div className="rounded-lg border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left p-4 font-medium">Name</th>
                <th className="text-left p-4 font-medium">Contact</th>
                <th className="text-left p-4 font-medium">Email</th>
                <th className="w-24 p-4"></th>
              </tr>
            </thead>
            <tbody>
              {owners.map((owner) => (
                <tr key={owner.id} className="border-b hover:bg-accent">
                  <td className="p-4 font-medium">{owner.name}</td>
                  <td className="p-4">{owner.contact || '-'}</td>
                  <td className="p-4">{owner.email || '-'}</td>
                  <td className="p-4">
                    <Button variant="ghost" size="sm">Edit</Button>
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
