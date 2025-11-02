// components/InvoiceCalculation.js
import React, { useState } from 'react';

const InvoiceCalculation = () => {
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [products, setProducts] = useState([]);
  const [errors, setErrors] = useState({});

  const validateInputs = () => {
    const newErrors = {};

  
    if (!productName.trim()) {
      newErrors.productName = 'Product name is required';
    }

 
    const productPrice = parseFloat(price);
    if (isNaN(productPrice) || productPrice <= 0) {
      newErrors.price = 'Please enter a valid price greater than 0';
    }

   
    const discountPercent = parseFloat(discount);
    if (discount === '') {
 
      setDiscount('0');
    } else if (isNaN(discountPercent)) {
      newErrors.discount = 'Please enter a valid discount percentage';
    } else if (discountPercent < 0 || discountPercent > 100) {
      newErrors.discount = 'Discount must be between 0 and 100%';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const addProduct = () => {
    if (!validateInputs()) {
      return;
    }

    const productPrice = parseFloat(price);
    const discountPercent = parseFloat(discount) || 0;

    const finalPrice = discountPercent > 0 
      ? productPrice - (productPrice * discountPercent / 100)
      : productPrice;

    const newProduct = {
      id: Date.now(),
      name: productName.trim(),
      originalPrice: productPrice,
      discount: discountPercent,
      finalPrice: finalPrice
    };

    setProducts([...products, newProduct]);
    setProductName('');
    setPrice('');
    setDiscount('');
    setErrors({});
  };

  const removeProduct = (id) => {
    setProducts(products.filter(product => product.id !== id));
  };

  const totalPrice = products.reduce((sum, product) => sum + product.finalPrice, 0);
  const totalDiscount = products.reduce((sum, product) => sum + (product.originalPrice - product.finalPrice), 0);
  const totalOriginalPrice = products.reduce((sum, product) => sum + product.originalPrice, 0);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addProduct();
    }
  };

  return (
    <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md p-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Invoice Calculation with Discounts</h1>
      
      <div className="bg-blue-50 p-6 rounded-lg mb-8 border border-blue-200">
        <h2 className="text-xl font-semibold text-blue-700 mb-4">Add Product</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Product Name"
              className={`p-3 border rounded-lg focus:outline-none focus:ring-2 w-full ${
                errors.productName 
                  ? 'border-red-300 focus:ring-red-500 bg-red-50' 
                  : 'border-blue-300 focus:ring-blue-500'
              }`}
            />
            {errors.productName && (
              <p className="text-red-500 text-sm mt-1">{errors.productName}</p>
            )}
          </div>
          
          <div>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Price"
              min="0"
              step="0.01"
              className={`p-3 border rounded-lg focus:outline-none focus:ring-2 w-full ${
                errors.price 
                  ? 'border-red-300 focus:ring-red-500 bg-red-50' 
                  : 'border-blue-300 focus:ring-blue-500'
              }`}
            />
            {errors.price && (
              <p className="text-red-500 text-sm mt-1">{errors.price}</p>
            )}
          </div>
          
          <div>
            <input
              type="number"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Discount %"
              min="0"
              max="100"
              step="0.1"
              className={`p-3 border rounded-lg focus:outline-none focus:ring-2 w-full ${
                errors.discount 
                  ? 'border-red-300 focus:ring-red-500 bg-red-50' 
                  : 'border-blue-300 focus:ring-blue-500'
              }`}
            />
            {errors.discount && (
              <p className="text-red-500 text-sm mt-1">{errors.discount}</p>
            )}
          </div>
          
          <button
            onClick={addProduct}
            className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold h-full shadow-md"
          >
            Add Product
          </button>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Product List</h2>
        
        {products.length === 0 ? (
          <p className="text-center text-gray-500 py-4">No products added yet</p>
        ) : (
          <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-y-auto border border-gray-200">
            {products.map(product => (
              <div
                key={product.id}
                className="flex justify-between items-center p-4 mb-3 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-lg mb-2">{product.name}</h3>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <span className="text-gray-600">
                      Original: <span className="font-medium">${product.originalPrice.toFixed(2)}</span>
                    </span>
                    {product.discount > 0 && (
                      <span className="text-red-500">
                        Discount: <span className="font-medium">{product.discount}%</span>
                        <span className="ml-1">(-${(product.originalPrice - product.finalPrice).toFixed(2)})</span>
                      </span>
                    )}
                    <span className="text-green-600 font-semibold">
                      Final: ${product.finalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => removeProduct(product.id)}
                  className="text-red-600 hover:text-red-800 transition-colors p-2 bg-red-50 rounded-lg hover:bg-red-100"
                  title="Remove product"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>


      <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6 rounded-lg border-2 border-green-600 shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">Invoice Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="p-4 rounded-lg border border-white border-opacity-30">
            <h3 className="text-lg font-semibold mb-2">Total Products</h3>
            <p className="text-3xl font-bold drop-shadow-lg">{products.length}</p>
          </div>
          <div className=" p-4 rounded-lg border border-white border-opacity-30">
            <h3 className="text-lg font-semibold mb-2">Total Discount</h3>
            <p className="text-3xl font-bold drop-shadow-lg text-yellow-300">
              -${totalDiscount.toFixed(2)}
            </p>
            <p className=" mt-1">
              {totalOriginalPrice > 0 && 
                `${((totalDiscount / totalOriginalPrice) * 100).toFixed(1)}% of total`
              }
            </p>
          </div>
          <div className="bg-red p-4 rounded-lg border-2 border-white border-opacity-50">
            <h3 className="text-lg font-semibold mb-2">Final Total</h3>
            <p className="text-3xl font-bold drop-shadow-lg">${totalPrice.toFixed(2)}</p>
            {totalOriginalPrice > 0 && (
              <p className="mt-1 line-through">
                Original: ${totalOriginalPrice.toFixed(2)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceCalculation;