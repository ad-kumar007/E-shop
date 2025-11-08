import { v4 as uuidv4 } from 'uuid';
import { products } from '../data/products.js';
import { getCart, saveCart } from '../data/cart.js';

// Get cart items with total
export const getCartItems = (req, res) => {
  try {
    const sessionId = req.headers['session-id'] || 'default';
    const cart = getCart(sessionId);
    
    // Calculate total price
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    res.json({
      success: true,
      data: {
        items: cart,
        total: parseFloat(total.toFixed(2)),
        itemCount: cart.reduce((sum, item) => sum + item.qty, 0)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch cart',
      message: error.message
    });
  }
};

// Add item to cart
export const addToCart = (req, res) => {
  try {
    const { productId, qty } = req.body;
    
    // Validation
    if (!productId || !qty || qty < 1) {
      return res.status(400).json({
        success: false,
        error: 'Invalid product ID or quantity'
      });
    }
    
    // Find product
    const product = products.find(p => p.id === parseInt(productId));
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }
    
    const sessionId = req.headers['session-id'] || 'default';
    const cart = getCart(sessionId);
    
    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(item => item.productId === parseInt(productId));
    
    if (existingItemIndex > -1) {
      // Update quantity
      cart[existingItemIndex].qty += parseInt(qty);
    } else {
      // Add new item
      const cartItem = {
        id: uuidv4(),
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        qty: parseInt(qty)
      };
      cart.push(cartItem);
    }
    
    saveCart(sessionId, cart);
    
    res.status(201).json({
      success: true,
      message: 'Item added to cart',
      data: cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to add item to cart',
      message: error.message
    });
  }
};

// Update cart item quantity
export const updateCartItem = (req, res) => {
  try {
    const { id } = req.params;
    const { qty } = req.body;
    
    if (!qty || qty < 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid quantity'
      });
    }
    
    const sessionId = req.headers['session-id'] || 'default';
    const cart = getCart(sessionId);
    
    const itemIndex = cart.findIndex(item => item.id === id);
    
    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Cart item not found'
      });
    }
    
    if (qty === 0) {
      // Remove item if quantity is 0
      cart.splice(itemIndex, 1);
    } else {
      cart[itemIndex].qty = parseInt(qty);
    }
    
    saveCart(sessionId, cart);
    
    res.json({
      success: true,
      message: 'Cart updated',
      data: cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update cart',
      message: error.message
    });
  }
};

// Remove item from cart
export const removeFromCart = (req, res) => {
  try {
    const { id } = req.params;
    const sessionId = req.headers['session-id'] || 'default';
    const cart = getCart(sessionId);
    
    const itemIndex = cart.findIndex(item => item.id === id);
    
    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Cart item not found'
      });
    }
    
    cart.splice(itemIndex, 1);
    saveCart(sessionId, cart);
    
    res.json({
      success: true,
      message: 'Item removed from cart',
      data: cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to remove item',
      message: error.message
    });
  }
};

// Clear entire cart
export const clearCart = (req, res) => {
  try {
    const sessionId = req.headers['session-id'] || 'default';
    saveCart(sessionId, []);
    
    res.json({
      success: true,
      message: 'Cart cleared',
      data: []
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to clear cart',
      message: error.message
    });
  }
};
