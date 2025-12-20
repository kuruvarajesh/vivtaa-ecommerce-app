import { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import ProductList from '../components/Product/ProductList';
import useFetch from '../components/customHooks/useFetch';

export default function ProductListPage() {
  const [searchQuery, setSearchQuery] = useState('');


  const {loading, products} = useFetch("http://localhost:3000/api/products")
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <div className="ml-56 p-6">
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <ProductList products={products} loading={loading}/>
      </div>
    </div>
  );
}
