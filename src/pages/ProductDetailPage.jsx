import { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import useFetch from '../components/customHooks/useFetch';
import ProductDetailCard from '../components/Product/ProductDetailCard';
import { useParams } from 'react-router-dom';

export default function ProductDetailPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { id } = useParams();

  const {loading,products} = useFetch(`http://localhost:3000/api/products/${id}`)

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <div className="ml-56 p-6">
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <ProductDetailCard loading={loading} products={products || []} />
      </div>
    </div>
  );
}
