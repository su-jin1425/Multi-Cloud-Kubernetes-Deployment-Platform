import { useClusterStore } from '../store/clusterStore';
import { Activity, Cloud, Server } from 'lucide-react';

export default function Dashboard() {
  const clusters = useClusterStore((state) => state.clusters);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Multi-Cloud Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Server size={24} /></div>
          <div>
            <p className="text-gray-500 text-sm">Total Clusters</p>
            <p className="text-2xl font-bold">{clusters.length}</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-lg"><Activity size={24} /></div>
          <div>
            <p className="text-gray-500 text-sm">Active Deployments</p>
            <p className="text-2xl font-bold">14</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-lg"><Cloud size={24} /></div>
          <div>
            <p className="text-gray-500 text-sm">Providers Used</p>
            <p className="text-2xl font-bold">3</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
          <h2 className="text-lg font-semibold text-gray-800">Cluster Status</h2>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50 text-gray-500 text-sm text-left">
            <tr>
              <th className="px-6 py-3 font-medium">Name</th>
              <th className="px-6 py-3 font-medium">Provider</th>
              <th className="px-6 py-3 font-medium">Region</th>
              <th className="px-6 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
            {clusters.map((cluster) => (
              <tr key={cluster.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-medium">{cluster.name}</td>
                <td className="px-6 py-4">{cluster.provider}</td>
                <td className="px-6 py-4">{cluster.region}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    cluster.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {cluster.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
