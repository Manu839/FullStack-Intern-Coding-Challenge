import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import PageWrapper from '../../components/layout/PageWrapper';
import Sidebar from '../../components/layout/Sidebar';
import { HiHome, HiUsers, HiOfficeBuilding, HiStar } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const adminLinks = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: <HiHome size={20} /> },
  { to: '/admin/users', label: 'Users', icon: <HiUsers size={20} /> },
  { to: '/admin/stores', label: 'Stores', icon: <HiOfficeBuilding size={20} /> },
];

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/admin/dashboard');
        setStats(res.data);
      } catch (err) {
        toast.error('Failed to load dashboard stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <PageWrapper hasSidebar hideNavbar>
      <Sidebar links={adminLinks} />
      <div className="mb-8">
        <h1 className="text-white text-3xl font-bold">Dashboard</h1>
        <p className="text-text-secondary mt-1">Overview of your platform</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Users" value={stats.totalUsers} icon={<HiUsers size={24} />} loading={loading} />
        <StatCard title="Total Stores" value={stats.totalStores} icon={<HiOfficeBuilding size={24} />} loading={loading} />
        <StatCard title="Total Ratings" value={stats.totalRatings} icon={<HiStar size={24} />} loading={loading} />
      </div>
    </PageWrapper>
  );
};

const StatCard = ({ title, value, icon, loading }) => (
  <div className="bg-surface border border-border rounded-xl p-6 flex flex-col items-center justify-center text-center">
    <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-text-secondary text-sm font-medium mb-1">{title}</h3>
    {loading ? (
      <div className="h-10 w-16 bg-surface-elevated animate-pulse rounded"></div>
    ) : (
      <div className="text-white text-4xl font-bold">{value}</div>
    )}
  </div>
);

export default AdminDashboard;
