import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import PageWrapper from '../../components/layout/PageWrapper';
import StarRating from '../../components/ui/StarRating';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import { HiSearch } from 'react-icons/hi';
import toast from 'react-hot-toast';

const UserStoreList = () => {
  const [stores, setStores] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedStore, setSelectedStore] = useState(null);
  const [ratingValue, setRatingValue] = useState(0);

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await api.get('/stores');
      setStores(res.data);
    } catch (err) {
      toast.error('Failed to load stores');
    } finally {
      setLoading(false);
    }
  };

  const calculateAvg = (ratings) => {
    if (!ratings || ratings.length === 0) return 0;
    const sum = ratings.reduce((acc, r) => acc + r.rating, 0);
    return (sum / ratings.length).toFixed(1);
  };

  const handleRateSubmit = async () => {
    if (!ratingValue) return;
    try {
      await api.post('/ratings', { storeId: selectedStore.id, rating: ratingValue });
      toast.success('Rating submitted!');
      setSelectedStore(null);
      setRatingValue(0);
      fetchStores();
    } catch (err) {
      toast.error('Failed to submit rating');
    }
  };

  const filteredStores = stores.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <PageWrapper>
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-white text-3xl font-bold">Browse Stores</h1>
          <p className="text-text-secondary mt-1">Find and rate your favorite stores</p>
        </div>
        <div className="relative w-full md:w-96">
          <HiSearch className="absolute left-3 top-3 text-text-muted" size={20} />
          <input 
            type="text" 
            placeholder="Search by name or address..." 
            className="w-full bg-surface border border-border rounded-lg pl-10 pr-4 py-2.5 text-text-primary focus:outline-none focus:border-primary transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStores.map(store => {
          const avg = calculateAvg(store.ratings);
          return (
            <div key={store.id} className="bg-surface border border-border rounded-xl p-5 flex flex-col hover:border-text-muted transition-colors">
              <h3 className="text-white text-lg font-bold mb-1">{store.name}</h3>
              <p className="text-text-secondary text-sm mb-4 line-clamp-2">{store.address}</p>
              
              <div className="mt-auto space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">Overall Rating</span>
                  <div className="flex items-center gap-2">
                    <StarRating value={Math.round(avg)} readonly size={16} />
                    <span className="text-white text-sm font-medium">{avg} <span className="text-text-muted font-normal">({store.ratings?.length || 0})</span></span>
                  </div>
                </div>
                <Button className="w-full" onClick={() => setSelectedStore(store)}>
                  Rate Store
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      <Modal isOpen={!!selectedStore} onClose={() => setSelectedStore(null)} title={`Rate ${selectedStore?.name}`}>
        <div className="flex flex-col items-center py-4">
          <StarRating value={ratingValue} onChange={setRatingValue} size={32} />
          <p className="mt-4 text-text-secondary">
            {ratingValue > 0 ? `You selected ${ratingValue} stars` : 'Select a rating'}
          </p>
          <Button className="w-full mt-6" disabled={!ratingValue} onClick={handleRateSubmit}>
            Submit Rating
          </Button>
        </div>
      </Modal>

    </PageWrapper>
  );
};

export default UserStoreList;
