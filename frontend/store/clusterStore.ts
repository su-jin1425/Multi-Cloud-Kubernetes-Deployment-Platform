import { create } from 'zustand';

interface Cluster {
  id: string;
  name: string;
  provider: 'AWS' | 'Azure' | 'GCP';
  region: string;
  status: 'provisioning' | 'active' | 'failed' | 'terminated';
}

interface ClusterState {
  clusters: Cluster[];
  setClusters: (clusters: Cluster[]) => void;
  addCluster: (cluster: Cluster) => void;
}

export const useClusterStore = create<ClusterState>((set) => ({
  clusters: [
    { id: '1', name: 'prod-eks-cluster', provider: 'AWS', region: 'us-west-2', status: 'active' },
    { id: '2', name: 'dev-aks-cluster', provider: 'Azure', region: 'eastus', status: 'active' },
  ],
  setClusters: (clusters) => set({ clusters }),
  addCluster: (cluster) => set((state) => ({ clusters: [...state.clusters, cluster] })),
}));
