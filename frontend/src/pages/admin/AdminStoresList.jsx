import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import PageWrapper from '../../components/layout/PageWrapper';
import Sidebar from '../../components/layout/Sidebar';
import { adminLinks } from './AdminDashboard';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import StarRating from '../../components/ui/StarRating';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const AdminStoresList = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await api.get('/stores');
      setStores(res.data);
    } catch (err) {
      toast.error('Failed to fetch stores');
    } finally {
      setLoading(false);
    }
  };

  const calculateAvg = (ratings) => {
    if (!ratings || ratings.length === 0) return 0;
    const sum = ratings.reduce((acc, r) => acc + r.rating, 0);
    return (sum / ratings.length).toFixed(1);
  };

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'address', label: 'Address' },
    {
      key: 'avgRating', label: 'Avg Rating', render: (_, row) => {
        const avg = calculateAvg(row.ratings);
        return (
          <div className="flex items-center gap-2">
            <StarRating value={Math.round(avg)} readonly size={16} />
            <span className="text-text-secondary">{avg} ({row.ratings?.length || 0})</span>
          </div>
        );
      }
    }
  ];

  return (
    <PageWrapper hasSidebar hideNavbar>
      <Sidebar links={adminLinks} />
      
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-white text-3xl font-bold">Stores</h1>
          <p className="text-text-secondary mt-1">Manage platform stores</p>
        </div>
        <Button onClick={() => navigate('/admin/stores/add')}>Add Store</Button>
      </div>

      <Table columns={columns} data={stores} />
    </PageWrapper>
  );
};

export default AdminStoresList;
