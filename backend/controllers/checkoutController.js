import { getCart, clearCart } from '../data/cart.js';

// Process checkout
export const processCheckout = (req, res) => {
  try {
    const { name, email, cartItems } = req.body;
    
    // Validation
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        error: 'Name and email are required'
      });
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid email format'
      });
    }
    
    const sessionId = req.headers['session-id'] || 'default';
    const cart = getCart(sessionId);
    
    if (cart.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Cart is empty'
      });
    }
    
    // Calculate total
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    // Generate order ID
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    
    // Create receipt
    const receipt = {
      orderId,
      customerName: name,
      customerEmail: email,
      items: cart.map(item => ({
        name: item.name,
        qty: item.qty,
        price: item.price,
        subtotal: parseFloat((item.price * item.qty).toFixed(2))
      })),
      total: parseFloat(total.toFixed(2)),
      timestamp: new Date().toISOString(),
      message: 'Thank you for your purchase!'
    };
    
    // Clear cart after successful checkout
    clearCart(sessionId);
    
    res.status(200).json({
      success: true,
      message: 'Checkout successful',
      data: receipt
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Checkout failed',
      message: error.message
    });
  }
};
