import { useState } from 'react';
import { products } from '../config/products';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import ProductList from '../components/Product/ProductList';

export default function ProductListPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <div className="ml-56 p-6">
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <ProductList products={products} />
      </div>
    </div>
  );
}
