import { FiCheckCircle, FiX } from 'react-icons/fi';

const ReceiptModal = ({ receipt, onClose }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      
      <div className="bg-white rounded-lg shadow-xl z-10 w-full max-w-lg">
        <div className="p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <FiCheckCircle className="w-8 h-8 text-green-600" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Successful!</h2>
          <p className="text-gray-600 mb-6">{receipt.message}</p>
          
          <div className="bg-gray-50 rounded-lg p-6 text-left mb-6">
            <div className="mb-4 pb-4 border-b">
              <p className="text-sm text-gray-600">Order ID</p>
              <p className="font-mono font-semibold">{receipt.orderId}</p>
            </div>
            
            <div className="mb-4 pb-4 border-b">
              <p className="text-sm text-gray-600">Customer</p>
              <p className="font-semibold">{receipt.customerName}</p>
              <p className="text-sm text-gray-600">{receipt.customerEmail}</p>
            </div>
            
            <div className="mb-4 pb-4 border-b">
              <p className="text-sm text-gray-600 mb-2">Items</p>
              {receipt.items.map((item, index) => (
                <div key={index} className="flex justify-between text-sm mb-1">
                  <span>{item.name} x {item.qty}</span>
                  <span className="font-semibold">${item.subtotal.toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold">Total</span>
              <span className="text-2xl font-bold text-primary-600">
                ${receipt.total.toFixed(2)}
              </span>
            </div>
            
            <div className="mt-4 pt-4 border-t">
              <p className="text-xs text-gray-500">
                {formatDate(receipt.timestamp)}
              </p>
            </div>
          </div>
          
          <button onClick={onClose} className="w-full btn-primary py-3">
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
