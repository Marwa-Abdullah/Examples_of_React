// components/OrderTracking.js
import React, { useState, useEffect } from 'react';

const OrderTracking = () => {
  const [orderNumber, setOrderNumber] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [foodRequest, setFoodRequest] = useState('');
  const [orders, setOrders] = useState([]);

  const statuses = [
    { id: 'new', name: 'New Order', color: 'bg-blue-500' },
    { id: 'preparing', name: 'Preparing', color: 'bg-yellow-500' },
    { id: 'ready', name: 'Ready for Delivery', color: 'bg-orange-500' },
    { id: 'delivered', name: 'Delivered', color: 'bg-green-500' }
  ];

  const addOrder = () => {
    if (!orderNumber || !customerName || !foodRequest) {
      alert('Please fill all fields');
      return;
    }

    const newOrder = {
      id: Date.now(),
      orderNumber,
      customerName,
      foodRequest,
      status: 'new',
      createdAt: new Date()
    };

    setOrders([...orders, newOrder]);
    setOrderNumber('');
    setCustomerName('');
    setFoodRequest('');
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };


  useEffect(() => {
    const interval = setInterval(() => {
      setOrders(prevOrders => 
        prevOrders.map(order => {
          const timeDiff = (new Date() - order.createdAt) / (1000 * 60); 
          
          if (order.status === 'new' && timeDiff >= 1) {
            return { ...order, status: 'preparing' };
          } else if (order.status === 'preparing' && timeDiff >= 3) {
            return { ...order, status: 'ready' };
          } else if (order.status === 'ready' && timeDiff >= 5) {
            return { ...order, status: 'delivered' };
          }
          return order;
        })
      );
    }, 30000); 

    return () => clearInterval(interval);
  }, []);

  const getStatusIndex = (status) => {
    return statuses.findIndex(s => s.id === status);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Order Tracking System for Restaurant</h1>
      
      <div className="bg-blue-50 p-6 rounded-lg mb-8">
        <h2 className="text-xl font-semibold text-blue-700 mb-4">Add New Order</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            placeholder="Order Number"
            className="p-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Customer Name"
            className="p-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex">
            <input
              type="text"
              value={foodRequest}
              onChange={(e) => setFoodRequest(e.target.value)}
              placeholder="Food Request"
              className="p-3 border border-blue-300 rounded-lg rounded-r-none focus:outline-none focus:ring-2 focus:ring-blue-500 flex-grow"
            />
            <button
              onClick={addOrder}
              className="bg-blue-600 text-white py-2 px-4 rounded-lg rounded-l-none hover:bg-blue-700 transition-colors whitespace-nowrap"
            >
              Add Order
            </button>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Orders List</h2>
        
        {orders.length === 0 ? (
          <p className="text-center text-gray-500 py-4">No orders yet</p>
        ) : (
          <div className="space-y-4">
            {orders.map(order => {
              const currentStatusIndex = getStatusIndex(order.status);
              const currentStatus = statuses[currentStatusIndex];
              
              return (
                <div key={order.id} className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">Order #{order.orderNumber}</h3>
                      <p className="text-gray-600">Customer: {order.customerName}</p>
                      <p className="text-gray-600">Request: {order.foodRequest}</p>
                    </div>
                    <div className={`text-white px-3 py-1 rounded-full ${currentStatus.color}`}>
                      {currentStatus.name}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex justify-between mb-1">
                      {statuses.map((status, index) => (
                        <div
                          key={status.id}
                          className={`h-2 rounded-full flex-1 mx-1 ${
                            index <= currentStatusIndex ? status.color : 'bg-gray-300'
                          }`}
                        ></div>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      {statuses.map(status => (
                        <span key={status.id}>{status.name}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    {statuses.map((status, index) => (
                      <button
                        key={status.id}
                        onClick={() => updateOrderStatus(order.id, status.id)}
                        disabled={index <= currentStatusIndex}
                        className={`px-3 py-1 rounded-lg text-sm ${
                          index <= currentStatusIndex
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {status.name}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderTracking;