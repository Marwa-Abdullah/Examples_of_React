// components/FamilyBudget.js
import React, { useState } from 'react';

const FamilyBudget = () => {
  const [income, setIncome] = useState('');
  const [expense, setExpense] = useState('');
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState('');

  const addTransaction = () => {
    const incomeAmount = parseFloat(income);
    const expenseAmount = parseFloat(expense);
    
    const hasValidIncome = !isNaN(incomeAmount) && incomeAmount > 0;
    const hasValidExpense = !isNaN(expenseAmount) && expenseAmount > 0;

    if (!hasValidIncome && !hasValidExpense) {
      setError('Please enter valid amounts for income or expense');
      return;
    }

    setError('');

    const currentTotalIncome = incomes.reduce((sum, inc) => sum + inc.amount, 0);
    const currentTotalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    if (hasValidExpense) {
      const newTotalExpenses = currentTotalExpenses + expenseAmount;
      const totalIncomeAfterAdd = currentTotalIncome + (hasValidIncome ? incomeAmount : 0);
      
      if (newTotalExpenses > totalIncomeAfterAdd) {
        setError('Expenses cannot be greater than total income!');
        return;
      }
    }

    if (hasValidIncome) {
      const newIncome = {
   
        amount: incomeAmount
      };
      setIncomes([...incomes, newIncome]);
      setIncome('');
    }

    if (hasValidExpense) {
      const newExpense = {
       
        amount: expenseAmount
      };
      setExpenses([...expenses, newExpense]);
      setExpense('');
    }
  };

  const resetBudget = () => {
    setIncomes([]);
    setExpenses([]);
    setError('');
  };

  const totalIncome = incomes.reduce((sum, income) => sum + income.amount, 0);
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const remaining = totalIncome - totalExpenses;

  return (
    <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md p-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Family Budget Management</h1>
      
      <div className="bg-blue-50 p-6 rounded-lg mb-8">
        <h2 className="text-xl font-semibold text-blue-700 mb-4">Add Transactions</h2>
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="number"
            value={income}
            onChange={(e) => {
              setIncome(e.target.value);
              setError('');
            }}
            placeholder="Income Amount"
            className="p-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="number"
            value={expense}
            onChange={(e) => {
              setExpense(e.target.value);
              setError('');
            }}
            placeholder="Expense Amount"
            className="p-3 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          <button
            onClick={addTransaction}
            className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            Add Transaction
          </button>
        </div>
      </div>

      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-700">Transactions List</h2>
          <button
            onClick={resetBudget}
            className="bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Reset Budget
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      



          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <h3 className="text-xl font-semibold text-green-700 mb-4 text-center">Incomes</h3>
            {incomes.length === 0 ? (
              <p className="text-center text-gray-500 py-4">No incomes yet</p>
            ) : (
              <div className="max-h-80 overflow-y-auto">
                {incomes.map(incomeItem => (
                  <div
                    key={incomeItem.id}
                    className="flex justify-between items-center p-3 mb-2 bg-white rounded-lg shadow-sm border-l-4 border-green-500"
                  >
                    <span className="font-semibold text-green-700">Income</span>
                    <span className="font-bold text-green-700">
                      ${incomeItem.amount.toFixed(2)}
                    </span>
                  </div>
                ))}
                <div className="mt-4 p-3 bg-green-200 rounded-lg border border-green-300">
                  <div className="flex justify-between items-center font-bold text-green-800">
                    <span>Total Income:</span>
                    <span>${totalIncome.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

         
         



          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <h3 className="text-xl font-semibold text-red-700 mb-4 text-center">Expenses</h3>
            {expenses.length === 0 ? (
              <p className="text-center text-gray-500 py-4">No expenses yet</p>
            ) : (
              <div className="max-h-80 overflow-y-auto">
                {expenses.map(expenseItem => (
                  <div
                    key={expenseItem.id}
                    className="flex justify-between items-center p-3 mb-2 bg-white rounded-lg shadow-sm border-l-4 border-red-500"
                  >
                    <span className="font-semibold text-red-700">Expense</span>
                    <span className="font-bold text-red-700">
                      ${expenseItem.amount.toFixed(2)}
                    </span>
                  </div>
                ))}
                <div className="mt-4 p-3 bg-red-200 rounded-lg border border-red-300">
                  <div className="flex justify-between items-center font-bold text-red-800">
                    <span>Total Expenses:</span>
                    <span>${totalExpenses.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

     
     
      <div className={`p-6 rounded-lg border-2 ${
        remaining >= 0 
          ? 'bg-gradient-to-r from-green-500 to-blue-500 border-green-600' 
          : 'bg-gradient-to-r from-red-500 to-orange-500 border-red-600'
      } text-white shadow-lg`}>
        <h2 className="text-2xl font-bold mb-6 text-center">Budget Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="bg-green-600 p-4 rounded-lg border border-white border-opacity-30">
            <p className="text-lg  font-semibold mb-2">Total Income</p>
            <p className="text-3xl bg-green-600  font-bold">${totalIncome.toFixed(2)}</p>
          </div>
          <div className="bg-green-600 p-4 rounded-lg border border-white border-opacity-30">
            <p className="text-lg font-semibold mb-2">Total Expenses</p>
            <p className="text-3xl font-bold">${totalExpenses.toFixed(2)}</p>
          </div>
          <div className={`p-4 rounded-lg border-2 ${
            remaining >= 0 
              ? 'bg-green-600 border-green-700' 
              : 'bg-red-600 border-red-700'
          }`}>
            <p className="text-lg font-semibold mb-2">Remaining Budget</p>
            <p className="text-3xl font-bold">
              ${Math.max(0, remaining).toFixed(2)}
            </p>
            {remaining < 0 && (
              <p className="text-sm mt-2 text-yellow-200">
                Warning: You are over budget!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FamilyBudget;