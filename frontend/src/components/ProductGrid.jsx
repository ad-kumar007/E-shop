import { useState } from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, onCartUpdate, showToast }) => {
  const [addingToCart, setAddingToCart] = useState({});

  const handleAddToCart = async (productId) => {
    setAddingToCart(prev => ({ ...prev, [productId]: true }));
    try {
      await onCartUpdate();
      showToast('Product added to cart!', 'success');
    } catch (error) {
      showToast('Failed to add product to cart', 'error');
    } finally {
      setAddingToCart(prev => ({ ...prev, [productId]: false }));
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Products</h2>
        <p className="text-gray-600">Discover our amazing collection of tech products</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
            isAdding={addingToCart[product.id]}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
