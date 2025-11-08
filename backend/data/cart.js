// In-memory cart storage (session-based simulation)
// In production, this would be stored in a database with user sessions

export let cartStore = {};

// Helper function to initialize cart for a session
export const getCart = (sessionId = 'default') => {
  if (!cartStore[sessionId]) {
    cartStore[sessionId] = [];
  }
  return cartStore[sessionId];
};

// Helper function to clear cart
export const clearCart = (sessionId = 'default') => {
  cartStore[sessionId] = [];
};

// Helper function to save cart
export const saveCart = (sessionId = 'default', cart) => {
  cartStore[sessionId] = cart;
};
