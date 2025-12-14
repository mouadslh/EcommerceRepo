import React, { useState, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import { Search, Filter } from 'lucide-react';

const Products: React.FC = () => {
  const { state } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', ...Array.from(new Set(state.products.map(p => p.category)))];

  const filteredProducts = state.products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  useEffect(() => {
    const sampleProducts = [
      {
        id: '1',
        name: 'Ordinateur Portable Pro',
        description: 'Ordinateur portable haute performance pour professionnels',
        price: 899.99,
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
        stock: 15,
        category: 'Électronique'
      },
      {
        id: '2',
        name: 'Smartphone Premium',
        description: 'Dernier modèle de smartphone avec écran AMOLED',
        price: 699.99,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
        stock: 25,
        category: 'Électronique'
      },
      {
        id: '3',
        name: 'Casque Audio Sans Fil',
        description: 'Casque Bluetooth avec réduction de bruit',
        price: 149.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        stock: 50,
        category: 'Accessoires'
      },
      {
        id: '4',
        name: 'Montre Connectée',
        description: 'Smartwatch avec suivi fitness et notifications',
        price: 249.99,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b7baf30?w=400',
        stock: 30,
        category: 'Accessoires'
      },
      {
        id: '5',
        name: 'Tablette Tactile',
        description: 'Tablette 10 pouces pour travail et divertissement',
        price: 399.99,
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
        stock: 20,
        category: 'Électronique'
      },
      {
        id: '6',
        name: 'Enceinte Bluetooth',
        description: 'Enceinte portable avec son haute définition',
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
        stock: 40,
        category: 'Accessoires'
      }
    ];
    
    if (state.products.length === 0) {
      state.products = sampleProducts;
    }
  }, [state.products]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Nos Produits</h1>
        
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'Toutes les catégories' : category}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        <p className="text-gray-600">
          {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''}
        </p>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Aucun produit trouvé</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
