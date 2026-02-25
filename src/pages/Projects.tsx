import { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Link } from 'react-router-dom';

const mockProjects = [
  { id: 1, name: 'Alpha Residency', location: 'Salem, TN', ownerName: 'Ramesh Kumar', budget: 4500000, status: 'InProgress', startDate: '2026-01-15' },
  { id: 2, name: 'Beta Commercial', location: 'Chennai', ownerName: 'Suresh Ltd', budget: 12500000, status: 'Planning', startDate: '2026-02-01' },
  { id: 3, name: 'Gamma Villas', location: 'Coimbatore', ownerName: 'Priya Constructions', budget: 3200000, status: 'Completed', startDate: '2025-11-20' },
];

export default function Projects() {
  const [projects, setProjects] = useState(mockProjects);
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">Projects</h1>
          <p className="text-xl text-gray-600 mt-2">Manage all construction projects (Total: {projects.length})</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>

      {/* Projects Table */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                <tr>
                  <th className="text-left p-6 font-semibold text-gray-700 border-b border-gray-200">Project Name</th>
                  <th className="text-left p-6 font-semibold text-gray-700 border-b border-gray-200">Location</th>
                  <th className="text-left p-6 font-semibold text-gray-700 border-b border-gray-200">Owner</th>
                  <th className="text-right p-6 font-semibold text-gray-700 border-b border-gray-200">Budget</th>
                  <th className="text-left p-6 font-semibold text-gray-700 border-b border-gray-200">Status</th>
                  <th className="text-left p-6 font-semibold text-gray-700 border-b border-gray-200">Start Date</th>
                  <th className="w-32 p-6"></th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-6 font-semibold text-gray-900">{project.name}</td>
                    <td className="p-6 text-gray-700">{project.location}</td>
                    <td className="p-6 text-gray-700">{project.ownerName}</td>
                    <td className="p-6 text-right">
                      <span className="font-bold text-green-600">₹{project.budget.toLocaleString()}</span>
                    </td>
                    <td className="p-6">
                      <Badge variant={project.status === 'Completed' ? 'default' : project.status === 'InProgress' ? 'secondary' : 'outline'}>
                        {project.status.replace(/([A-Z])/g, ' $1').trim()}
                      </Badge>
                    </td>
                    <td className="p-6 text-gray-700">{project.startDate}</td>
                    <td className="p-6">
                      <div className="flex space-x-2">
                        <Link to={`/projects/${project.id}`}>
                          <Button variant="ghost" size="sm" className="h-9">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button variant="ghost" size="sm" className="h-9 text-blue-600 hover:text-blue-700">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-9 text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
