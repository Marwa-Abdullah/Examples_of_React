
import React, { useState } from 'react';
import FamilyBudget from './Cmponents/FamilyBudget';
import InvoiceCalculation from './Cmponents/InvoiceCalculation';
import OrderTracking from './Cmponents/OrderTracking';
import FeedbackSystem from './Cmponents/FeedbackSystem';
import FitnessTracker from './Cmponents/FitnessTracker';
import Navbar from './Cmponents/Navbar';



function App() {
  const [currentPage, setCurrentPage] = useState('budget');

  const renderPage = () => {
    switch (currentPage) {
      case 'budget':
        return <FamilyBudget />;
      case 'invoice':
        return <InvoiceCalculation />;
      case 'orders':
        return <OrderTracking/>;
      case 'feedback':
        return <FeedbackSystem />;
      case 'fitness':
        return <FitnessTracker />;
      default:
        return <FamilyBudget />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="container mx-auto px-4 py-8">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;