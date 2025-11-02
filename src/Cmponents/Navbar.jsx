// components/Navbar.js
import React from 'react';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { id: 'budget', name: 'Family Budget' },
    { id: 'invoice', name: 'Invoice Calculator' },
    { id: 'orders', name: 'Order Tracking' },
    { id: 'feedback', name: 'Feedback System' },
    { id: 'fitness', name: 'Fitness Tracker' }
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="text-white font-bold text-xl">My Apps</div>
          <div className="flex space-x-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  currentPage === item.id
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-white hover:bg-blue-500'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;