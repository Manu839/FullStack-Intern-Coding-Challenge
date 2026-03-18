import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import PageWrapper from '../../components/layout/PageWrapper';
import Table from '../../components/ui/Table';
import StarRating from '../../components/ui/StarRating';
import toast from 'react-hot-toast';

const OwnerDashboard = () => {
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyStore();
  }, []);

  const fetchMyStore = async () => {
    try {
      const res = await api.get('/stores/owner');
      if (res.data && res.data.length > 0) {
        setStore(res.data[0]);
      }
    } catch (err) {
      toast.error('Failed to load store data');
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
    { key: 'userName', label: 'User Name', sortable: true, render: (_, row) => row.user?.name || 'Unknown' },
    { key: 'userEmail', label: 'User Email', sortable: true, render: (_, row) => row.user?.email || 'N/A' },
    { key: 'rating', label: 'Rating', sortable: true, render: (val) => <StarRating value={val} readonly size={16} /> },
    { key: 'createdAt', label: 'Date', sortable: true, render: (val) => new Date(val).toLocaleDateString() },
  ];

  if (loading) return <PageWrapper><div className="text-center py-10 text-white">Loading...</div></PageWrapper>;

  if (!store) {
    return (
      <PageWrapper>
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-white mb-2">No Store Assigned</h2>
          <p className="text-text-secondary">Please contact the administrator to link a store to your account.</p>
        </div>
      </PageWrapper>
    );
  }

  const avg = calculateAvg(store.ratings);

  return (
    <PageWrapper>
      <div className="mb-8">
        <h1 className="text-white text-3xl font-bold">{store.name}</h1>
        <p className="text-text-secondary mt-1">{store.address}</p>
      </div>

      <div className="bg-surface border border-border rounded-xl p-6 flex flex-col items-center justify-center text-center mb-8 max-w-sm">
        <h3 className="text-text-secondary text-sm font-medium mb-4">Average Rating</h3>
        <div className="flex items-center gap-3 mb-2">
          <StarRating value={Math.round(avg)} readonly size={40} />
          <span className="text-white text-5xl font-bold">{avg}</span>
        </div>
        <p className="text-text-muted text-sm">({store.ratings?.length || 0} total ratings)</p>
      </div>

      <div>
        <h2 className="text-xl font-bold text-white mb-4">Ratings Received</h2>
        <Table columns={columns} data={store.ratings || []} />
      </div>

    </PageWrapper>
  );
};

export default OwnerDashboard;
