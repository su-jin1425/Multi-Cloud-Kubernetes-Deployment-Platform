import Link from 'next/link';
import { LayoutDashboard, Server, Settings, Activity, GitBranch } from 'lucide-react';

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <h2 className="text-xl font-bold">Multi-Cloud K8s</h2>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <Link href="/" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 transition-colors">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>
        <Link href="/clusters" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 transition-colors text-gray-400 hover:text-white">
          <Server size={20} />
          <span>Clusters</span>
        </Link>
        <Link href="/deployments" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 transition-colors text-gray-400 hover:text-white">
          <GitBranch size={20} />
          <span>GitOps Sync</span>
        </Link>
        <Link href="/monitoring" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 transition-colors text-gray-400 hover:text-white">
          <Activity size={20} />
          <span>Monitoring</span>
        </Link>
      </nav>
      <div className="p-4 border-t border-gray-800">
        <Link href="/settings" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 transition-colors text-gray-400 hover:text-white">
          <Settings size={20} />
          <span>Settings</span>
        </Link>
      </div>
    </div>
  );
}
