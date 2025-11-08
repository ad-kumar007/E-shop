import { FiShoppingCart } from 'react-icons/fi';
import { addToCart } from '../services/api';

const ProductCard = ({ product, onAddToCart, isAdding }) => {
  const handleAddToCart = async () => {
    try {
      await addToCart(product.id, 1);
      onAddToCart(product.id);
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  return (
    <div className="card group">
      <div className="relative overflow-hidden bg-gray-200 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary-600">
            ${product.price.toFixed(2)}
          </span>
          
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className="btn-primary flex items-center space-x-2 text-sm"
          >
            {isAdding ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Adding...</span>
              </>
            ) : (
              <>
                <FiShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
