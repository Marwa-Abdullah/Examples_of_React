// components/FeedbackSystem.js
import React, { useState } from 'react';

const FeedbackSystem = () => {
  const [feedback, setFeedback] = useState('');
  const [feedbacks, setFeedbacks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const addFeedback = () => {
    if (!feedback.trim()) {
      alert('Please enter feedback text');
      return;
    }

    const newFeedback = {
      id: Date.now(),
      text: feedback,
      date: new Date().toLocaleString()
    };

    setFeedbacks([...feedbacks, newFeedback]);
    setFeedback('');
  };

  const deleteFeedback = (id) => {
    setFeedbacks(feedbacks.filter(item => item.id !== id));
  };

  const startEditing = (id, text) => {
    setEditingId(id);
    setEditText(text);
  };

  const saveEdit = () => {
    if (!editText.trim()) {
      alert('Please enter feedback text');
      return;
    }

    setFeedbacks(feedbacks.map(item => 
      item.id === editingId ? { ...item, text: editText } : item
    ));
    setEditingId(null);
    setEditText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">User Feedback System</h1>
      
      <div className="bg-blue-50 p-6 rounded-lg mb-8">
        <h2 className="text-xl font-semibold text-blue-700 mb-4">Add New Feedback</h2>
        <div className="flex flex-col space-y-3">
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Write your feedback here..."
            rows="3"
            className="p-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
          <button
            onClick={addFeedback}
            className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add Feedback
          </button>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Feedback List</h2>
        
        {feedbacks.length === 0 ? (
          <p className="text-center text-gray-500 py-4">No feedback yet</p>
        ) : (
          <div className="space-y-4">
            {feedbacks.map(item => (
              <div key={item.id} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                {editingId === item.id ? (
                  <div className="space-y-3">
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      rows="3"
                      className="w-full p-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    ></textarea>
                    <div className="flex space-x-2">
                      <button
                        onClick={saveEdit}
                        className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="text-gray-700 mb-2">{item.text}</p>
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span>{item.date}</span>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => startEditing(item.id, item.text)}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteFeedback(item.id)}
                          className="text-red-600 hover:text-red-800 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedbackSystem;